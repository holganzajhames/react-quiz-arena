# React Quiz Arena: Answers

> AI-assisted retrospective reference and test observations.

Name: Jhames Emmanuel R. Holganza (please verify)
GitHub username: holganzajhames

## Part B · Predict, then run
Write each answer BEFORE you run the code. Do not change an answer after you run it:
a wrong prediction with a correct explanation of what really happened still earns 1 point.

P1: B, because the Vite starter mounts inside React StrictMode, which runs an additional setup/cleanup cycle in development.
Actually: 2 questions.json requests appeared; the page loaded 12 questions.
P2: B, because the misspelled path either fails HTTP or returns HTML instead of JSON, which the catch handles.
Actually: The error message appeared. The misspelled request did not provide the questions JSON.
P3: C, because 'strat' does not match any case and the reducer throws.
Actually: The screen became blank; the browser reported Unknown action: strat.
P4: A, because option 0 is incorrect (the answer is option 1), so the score stays zero, the selected option turns red, the correct one teal, and the rest fade.
Actually: The score remained 0/120, selected option red, correct option teal/green, and other choices faded.
P5: B, because the dispatch queues a render and nextRef.current is still null when the handler attempts focus. The existing effect may subsequently focus Next.
Actually: The console reported a null focus error. Next appeared, and the active element was 'Next' because the original effect remained in the shown code. B is the closest choice, but it omits the existing effect.
P6: B, because the timer unmounts when the status becomes finished and the useEffect cleanup clears its interval.
Actually: Finishing unmounted Timer; both Timer interval IDs were cleared by cleanup (the unrelated Vite heartbeat was separate).
P7: B, because StrictMode invokes setup twice in development, so without cleanup both intervals run.
Actually: After roughly two seconds the timer displayed ⏱ 2:56; it dropped about four seconds, confirming two ticks per real second.
P8: B, because each hook call has independent useState; writing localStorage does not dispatch a state update to the other hook.
Actually: A temporary two-consumer test showed one: 1 and two: 0 after clicking the first consumer.
P9: C, because three separate input updates each render the leaderboard twice under development StrictMode.
Actually: Typing Ana without saving logged sorting 6 times before useMemo.
P10: B, because Header outside the provider receives the default null context and destructuring difficulty throws.
Actually: The browser displayed a blank app and reported a null context error for difficulty.

## Part C · Bug hunt
For each bug: what you saw, why it happened, and how you fixed it.

Bug 1: Saw a blank page and Too many re-renders error. onClick={giveBonus()} called a state setter during render, creating a render loop. Changed it to onClick={giveBonus}, passing the function for React to call on click. Verified the page loads.
Bug 2: Saw the name input retain only 'A' when typing Ana. Defining NameField inside PlayerCard created a new component identity every render, remounting the input and losing focus. Moved NameField outside and passed name/setName as props. Verified typing Ana works.
Bug 3: Saw the bonus button add only 1 XP. The five queued updates used the same xp snapshot. Used functional updater setXp(previous => previous + 1), which composes all five updates. Verified 5 XP then 10 XP after two clicks.
Bug 4: Saw the badge fail to appear immediately, then appear after an XP update. push mutated the existing state array and setBadges received the identical reference. Used a functional setter returning a new array with spread syntax. Verified the badge appears on the first click.
Bug 5: Saw a lone 0 below the buttons when badges was empty. JavaScript returned the number 0 from badges.length && JSX, and React renders numbers. Changed the condition to badges.length > 0, producing a boolean. Verified no stray 0 appears.
