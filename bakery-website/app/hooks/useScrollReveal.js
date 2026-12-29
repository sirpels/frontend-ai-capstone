import { useLayoutEffect } from "react";

// Scroll reveals for the elements inside rootRef. They replay every time
// they come back into view, scrolling down or up.
//
// Two kinds of element take part:
// - [data-reveal]: revealed by CSS transitions (see styles/motion.css). This
//   hook sets data-reveal-state: "pending" (hidden, waiting) and "shown".
// - [data-replay="name"]: entrances that CSS plays by itself from the first
//   paint (the hero and page intro). Elements with the same name form one
//   group. While the whole group is off screen, its animations are rewound
//   to their first frame and paused; when it returns, they play again,
//   without the lead-in delay the whole group shares on first load.
//
// So that nothing flickers or restarts while it is on screen:
// - an element is revealed (or replayed) when it crosses the line 10% above
//   the bottom of the viewport, or comes in from the top;
// - it is reset only once it is completely outside the viewport, so a
//   partly visible element is never reset:
//   - below the viewport, as soon as it is fully out of view. Its hidden
//     state only moves it further down, so it cannot come back by itself;
//   - above the viewport, once it is TOP_RESET_REM + 1px past the edge. The
//     hidden state moves an element down by its rise (at most 3rem in the
//     CSS), so resetting any closer would let it slide back into view,
//     reveal, leave and reset again in a loop.
//
// The prerendered HTML shows everything, so:
// - without JavaScript, or before hydration, all content is visible;
// - content already on screen at load is not hidden: CSS gives it its own
//   entrance from the first paint (see styles/motion.css), and it replays
//   once it has left the screen and come back;
// - with reduced motion requested, nothing is hidden or animated.
// Two observers do all the work: no scroll listeners, and nothing runs
// while an element stays on one side of the lines.
const TOP_RESET_REM = 3;

export default function useScrollReveal(rootRef) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !("IntersectionObserver" in window)) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    // Controlling CSS animations from script (Web Animations API).
    const canControl =
      "getAnimations" in Element.prototype &&
      typeof CSSAnimation === "function" &&
      typeof CSSTransition === "function";
    const units = [];
    const unitOf = new Map();

    const addUnit = (members, unit) => {
      Object.assign(unit, { members, inView: new Set(), near: new Set(members) });
      units.push(unit);
      for (const member of members) unitOf.set(member, unit);
    };

    // Scroll reveals. Those still below the fold start hidden, as before.
    for (const element of root.querySelectorAll("[data-reveal]")) {
      if (element.getBoundingClientRect().top >= window.innerHeight * 0.9) {
        element.dataset.revealState = "pending";
      }
      addUnit([element], {
        hidden: element.dataset.revealState === "pending",
        show: () => {
          element.dataset.revealState = "shown";
        },
        hide: () => {
          element.dataset.revealState = "pending";
          // A few reveal properties also have transitions outside the shown
          // state (the photo zooms, the ordering steps). Finish them, so the
          // element is fully reset now rather than easing back off screen,
          // and its next reveal starts from the beginning.
          if (!canControl) return;
          for (const animation of element.getAnimations({ subtree: true })) {
            if (animation instanceof CSSTransition) animation.finish();
          }
        },
      });
    }

    // CSS entrances, grouped by name. Only one-off, time-based animations
    // are rewound: looping ones (the steam) and scroll-linked drifts are
    // left as they are.
    if (canControl) {
      const groups = new Map();
      for (const element of root.querySelectorAll("[data-replay]")) {
        const name = element.dataset.replay;
        groups.set(name, [...(groups.get(name) ?? []), element]);
      }

      const isEntrance = (animation) =>
        animation instanceof CSSAnimation &&
        animation.timeline === document.timeline &&
        animation.effect?.getTiming().iterations !== Infinity;

      // The one-off, time-based animations an element's CSS declares (the
      // same kind isEntrance accepts), read from its computed style.
      const declaredEntrances = (element) => {
        const style = getComputedStyle(element);
        if (style.animationName === "none") return [];
        const list = (value) => (value || "auto").split(",").map((part) => part.trim());
        const counts = list(style.animationIterationCount);
        const timelines = list(style.animationTimeline);
        return list(style.animationName).filter(
          (name, index) =>
            name !== "none" &&
            counts[index % counts.length] !== "infinite" &&
            timelines[index % timelines.length] === "auto",
        );
      };

      for (const members of groups.values()) {
        // Once a one-off animation has finished, the browser stops listing
        // it unless it holds its end state. The photo settles do not (so the
        // hover zoom can move the photo afterwards), so the animations seen
        // now, while they run, are kept, and the list is topped up each time
        // it is used. An animation CSS has since removed (for example when
        // reduced motion is switched on) is "idle" and is dropped, never
        // played again.
        const known = new Set();
        const entrances = () => {
          for (const member of members) {
            for (const animation of member.getAnimations({ subtree: true })) {
              if (isEntrance(animation)) known.add(animation);
            }
          }
          for (const animation of known) if (animation.playState === "idle") known.delete(animation);
          return known;
        };
        entrances();

        // If this script arrived after an entrance had already finished (on a
        // slow connection), that animation was never seen and cannot be
        // rewound. Such an element is restarted instead: switching its
        // animation-name off and on makes CSS start its animations afresh.
        // This only runs from hide(), while the group is off screen, so the
        // restart is never seen; the new animations are then paused at their
        // first frame with the rest.
        const restartMissed = () => {
          for (const member of members) {
            for (const element of [member, ...member.querySelectorAll("*")]) {
              const missing = declaredEntrances(element).some(
                (name) =>
                  ![...known].some(
                    (animation) =>
                      animation.effect?.target === element &&
                      !animation.effect.pseudoElement &&
                      animation.animationName === name,
                  ),
              );
              if (!missing) continue;
              element.style.animationName = "none";
              getComputedStyle(element).animationName; // Applies the change.
              element.style.removeProperty("animation-name");
            }
          }
        };

        const play = () => {
          for (const animation of entrances()) animation.play();
        };

        addUnit(members, {
          hidden: false,
          show: play,
          // Played again on cleanup, so nothing is ever left paused.
          restore: play,
          hide: () => {
            entrances();
            restartMissed();
            // Rewound to where the group's first animation starts, so on its
            // return the sequence plays at once, keeping its own stagger.
            // (On phones, for example, the hero buttons wait for the text
            // on first load, but not when they scroll back into view.)
            const animations = [...entrances()];
            const lead = Math.min(...animations.map((animation) => animation.effect.getTiming().delay));
            for (const animation of animations) {
              animation.pause();
              animation.currentTime = lead;
            }
          },
        });
      }
    }

    if (units.length === 0) return undefined;

    // Keyboard focus never waits for an entrance: when a link or button
    // inside a reveal or replay group is focused from the keyboard, its
    // block is shown and its entrance jumps to the end, so the focused
    // element is fully visible at once. Mouse and touch are unaffected.
    const onFocusIn = (event) => {
      const target = event.target;
      if (!canControl || !target.matches?.(":focus-visible")) return;
      const host = target.closest("[data-reveal], [data-replay]");
      const unit = host && unitOf.get(host);
      if (!unit) return;
      if (unit.hidden) {
        unit.hidden = false;
        unit.show();
      }
      for (const animation of host.getAnimations({ subtree: true })) {
        if (animation.timeline !== document.timeline) continue;
        if (animation instanceof CSSTransition) animation.finish();
        else if (animation.effect?.getTiming().iterations !== Infinity) animation.finish();
      }
    };
    root.addEventListener("focusin", onFocusIn);

    // Both observers only record where each element is, then apply the
    // same rule, so it does not matter which of them reports first:
    // - show once any member is past the reveal line (inView);
    // - reset once every member is past the reset lines (none near or inView).
    const update = (unit) => {
      if (unit.hidden && unit.inView.size > 0) {
        unit.hidden = false;
        unit.show();
      } else if (!unit.hidden && unit.inView.size === 0 && unit.near.size === 0) {
        unit.hidden = true;
        unit.hide();
      }
    };

    const tracker = (key) => (entries) => {
      for (const entry of entries) {
        const unit = unitOf.get(entry.target);
        if (entry.isIntersecting) unit[key].add(entry.target);
        else unit[key].delete(entry.target);
        update(unit);
      }
    };

    // The reveal line: the element's top passes 10% above the bottom edge
    // (or its bottom comes in at the top).
    const enterObserver = new IntersectionObserver(tracker("inView"), {
      rootMargin: "0px 0px -10% 0px",
    });

    // The reset lines: TOP_RESET_REM + 1px above the viewport; the viewport
    // edge itself below and at the sides.
    const remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const exitObserver = new IntersectionObserver(tracker("near"), {
      rootMargin: `${Math.round(TOP_RESET_REM * remPx) + 1}px 0px 0px 0px`,
    });

    for (const element of unitOf.keys()) {
      enterObserver.observe(element);
      exitObserver.observe(element);
    }

    return () => {
      root.removeEventListener("focusin", onFocusIn);
      enterObserver.disconnect();
      exitObserver.disconnect();
      for (const unit of units) if (unit.hidden) unit.restore?.();
    };
  }, [rootRef]);
}
