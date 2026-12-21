# Answers — FocusFlow

Name:

## E

Prediction:
1. A: start timer
2. D: end of script
3. C: zero delay
4. B: one second later

The synchronous console.log lines run first, so A and D print before the timers. The timers goes to the browser under Web APIs which handles the timers. The timer with zero delay is queued as a macrotask on it and runs next, while the one-second timer waits for its 1000 ms delay before running.

## F

Pull request link:
https://github.com/ashishdev0016/focus-flow-ashish/pull/1