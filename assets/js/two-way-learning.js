(() => {
  const lab = document.querySelector('[data-learning-lab]');
  if (!lab) return;

  const fallback = lab.querySelector('.lab-fallback');
  const content = lab.querySelector('[data-lab-content]');
  const step = lab.querySelector('[data-lab-step]');
  const question = lab.querySelector('[data-lab-question]');
  const prompt = lab.querySelector('[data-lab-prompt]');
  const options = lab.querySelector('[data-lab-options]');
  const response = lab.querySelector('[data-lab-response]');
  const feedback = lab.querySelector('[data-lab-feedback]');
  const next = lab.querySelector('[data-lab-next]');

  function show(stepName, title, introduction, choices, moveFocus = true) {
    step.textContent = stepName;
    question.textContent = title;
    prompt.textContent = introduction;
    response.hidden = true;
    options.replaceChildren();
    for (const [label, action] of choices) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'lab-choice';
      button.textContent = label;
      button.addEventListener('click', action);
      options.append(button);
    }
    if (moveFocus) question.focus();
  }

  function answer(message, nextLabel, action) {
    feedback.textContent = message;
    next.textContent = nextLabel;
    next.onclick = action;
    response.hidden = false;
    options.replaceChildren();
    feedback.tabIndex = -1;
    feedback.focus();
  }

  function askFirst(moveFocus = true) {
    show('First enquiry · Your reply', '“I need an 890 mm panel by Monday. Can you help?”',
      'You’re the new sales colleague. The narrowest standard panel is 900 mm. What would you say?', [
        ['“We can make a custom panel. I’ll book it in for Monday.”', () => answer(
          'Custom is exactly right. The only part to revisit is Monday. Operations needs to confirm the date before you promise it. Give the buyer a clear next step: you’ll check and come back to them.',
          'Try that decision on a different order', askSecond)],
        ['“We can quote a custom panel. I’ll check Monday with Operations.”', () => answer(
          'You matched the size and kept the date open until Operations confirms it. Let’s skip the coaching on those points and try the same judgement on a different order.',
          'Go straight to the next order', askSecond)],
        ['“The 900 mm standard panel is our quickest option.”', () => answer(
          'That panel is 10 mm too wide. Start with what fits the job: quote custom, then ask Operations which dates are possible. Speed comes into it once the product meets the brief.',
          'Try a different order', askSecond)]
      ], moveFocus);
  }

  function askSecond() {
    show('Fresh enquiry · Check what you learnt', '“It has to be the custom finish. Can it be here by Friday?”',
      'The buyer has signed off the finish. Operations hasn’t confirmed Friday. How would you reply?', [
        ['“I’ll put the Friday delivery on your quote for approval.”', () => answer(
          'A date on the quote sounds like a commitment to the customer. Operations hasn’t confirmed Friday yet. Try a reply that tells the buyer what you can do now.',
          'Try the reply again', askSecond)],
        ['“I’ll quote the custom finish and check with Operations whether Friday is possible.”', () => answer(
          'You kept the agreed finish, offered the quote and checked the date. You’ve applied the rule to a new order without needing another reminder.',
          'Ask NOVA a question of your own', askBack)],
        ['“Let’s switch to the standard finish to save time.”', () => answer(
          'The buyer has already signed off the custom finish. Keep that requirement and check the delivery date. Try the reply again with both in mind.',
          'Try the reply again', askSecond)]
      ]);
  }

  function askBack() {
    show('Your turn to teach · A gap in the guide', 'What could NOVA learn from you?',
      'You’ve checked what you know. Pick something you’d raise with the sales lead.', [
        ['“Who can confirm the date when Operations is closed?”', () => finish(
          'Now you both know who to ask.',
          'The guide was silent on after-hours orders. In this example, the sales lead confirms that the duty manager covers Operations. NOVA can direct the next after-hours enquiry to the duty manager and teach the same rule to the next starter.')],
        ['“Buyers often ask to see a sample of the finish before signing off.”', () => finish(
          'The sales lead has something new to test.',
          'NOVA takes your observation to the sales lead. The team can try offering a sample, check whether it helps buyers decide and, if it does, add the approach to its sales guidance.')]
      ]);
  }

  function finish(title, description) {
    show('Back to the team · Owner review', title, description, [
      ['Start the exercise again', () => askFirst()]
    ]);
  }

  askFirst(false);
  fallback.hidden = true;
  content.hidden = false;
})();
