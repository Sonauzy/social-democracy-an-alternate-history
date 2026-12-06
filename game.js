(() => {
  const chapters = [
    {
      date: "Winter, 1930",
      location: "An SPD neighborhood committee room",
      title: "The queue in the cold",
      text: "The relief fund is almost gone. Outside, neighbors wait for coal vouchers; inside, the landlord has posted a notice about the meeting-room rent. Marta, the fictional committee secretary, says the biscuit tin is not a budget category. Nobody agrees.",
      choices: [
        {
          label: "Keep the room open and organize a shared supper.",
          effects: { solidarity: 1, morale: 1 },
          result: "The room stays open. The supper is mostly soup, but the singing carries down the stairwell."
        },
        {
          label: "Spend the reserve on coal vouchers for the coldest households.",
          effects: { trust: 1, morale: -1 },
          result: "Several families get through the week warmer. The committee meets in a borrowed bakery, beside a very judgmental oven."
        },
        {
          label: "Ask local shops to contribute supplies, with a public ledger.",
          effects: { trust: 1, solidarity: 1 },
          result: "The ledger makes every donation visible. The baker gives flour, then requests his name be spelled correctly."
        }
      ]
    },
    {
      date: "Spring, 1931",
      location: "A hurried public meeting",
      title: "The emergency meeting",
      text: "An emergency decree has narrowed the room for parliamentary action. The committee must answer anxious neighbors without promising that one meeting can undo a national crisis. A hand-lettered sign reads: PLEASE LET THE CHAIR FINISH THE AGENDA.",
      choices: [
        {
          label: "Invite unions, churches, and civic groups to a public forum.",
          effects: { solidarity: 1, trust: 1 },
          result: "The room is crowded and the questions are hard. For once, nobody asks who is responsible for bringing the extra chairs."
        },
        {
          label: "Train volunteers to explain what the decree changes locally.",
          effects: { trust: 1, morale: 1 },
          result: "Volunteers take careful notes from door to door. One resident corrects the committee's map, helpfully and at length."
        },
        {
          label: "Protect the committee's scarce funds and keep its work focused.",
          effects: { morale: 1, solidarity: -1 },
          result: "The smaller plan is manageable. Some allies feel left out, but the committee avoids spending money it does not have."
        }
      ]
    },
    {
      date: "Early summer, 1932",
      location: "The district assembly hall",
      title: "A very long afternoon",
      text: "Unemployment is rising, tempers are short, and a cross-party meeting has run past its scheduled end. A union delegate wants practical commitments; a liberal teacher wants the minutes to say exactly who agreed to what. The tea has gone cold, but it is still technically tea.",
      choices: [
        {
          label: "Write a modest shared pledge and let every group sign.",
          effects: { solidarity: 1, trust: 1 },
          result: "The pledge is smaller than anyone's speech. It is also signed, copied, and carried out before the room empties."
        },
        {
          label: "Keep the message centered on the committee's own platform.",
          effects: { morale: 1, trust: -1 },
          result: "The message is clear and volunteers can repeat it. The meeting's other groups leave without a common statement."
        },
        {
          label: "Hold a listening session before asking for signatures.",
          effects: { solidarity: 1, morale: 1 },
          result: "The minutes grow longer, but so does the list of people willing to help. The secretary requests a second pencil."
        }
      ]
    },
    {
      date: "Autumn, 1932",
      location: "A tram stop and a borrowed hall",
      title: "The election notice",
      text: "Another election is approaching, with the Nazi Party now a major electoral force. The committee can reach more people with neighborhood conversations or gather a larger crowd at a rally. A volunteer has made a banner; the lettering is excellent, though the banner is upside down.",
      choices: [
        {
          label: "Send small teams to listen at doorsteps and tram stops.",
          effects: { trust: 1, solidarity: 1 },
          result: "The conversations are slow and personal. The banner is turned around and becomes a useful tablecloth."
        },
        {
          label: "Hold a public rally with a clear, hopeful appeal.",
          effects: { morale: 1, trust: 1 },
          result: "The hall fills. The sound system squeals once, then behaves as if nothing happened."
        },
        {
          label: "Pair experienced speakers with new neighborhood volunteers.",
          effects: { solidarity: 1, morale: 1 },
          result: "New volunteers find their footing, and the veterans remember to leave room for questions."
        }
      ]
    },
    {
      date: "January, 1933",
      location: "The last tram home",
      title: "The last tram",
      text: "Hitler has been appointed chancellor. Democratic institutions are under severe pressure, and people who spoke freely last year are frightened now. The committee cannot control what happens next. It can decide whether neighbors still know where to find one another, and how to keep mutual aid going safely.",
      choices: [
        {
          label: "Keep a careful neighborhood aid network in touch.",
          effects: { solidarity: 1, trust: 1 },
          result: "The network is quiet, practical, and built around people who already trust one another. Nobody mistakes it for a guarantee."
        },
        {
          label: "Preserve the committee's records and make a plain public account.",
          effects: { trust: 1, morale: 1 },
          result: "The account is factual and restrained. It cannot stop what is coming, but it refuses to let neighbors be reduced to a statistic."
        },
        {
          label: "Share food, contacts, and support through trusted local groups.",
          effects: { solidarity: 1, morale: 1 },
          result: "The work becomes smaller and more personal. The old tea trolley makes one final, dignified trip around the block."
        }
      ]
    }
  ];

  const statNames = ["solidarity", "trust", "morale"];
  const state = {
    chapter: -1,
    stats: { solidarity: 2, trust: 2, morale: 2 },
    waiting: false,
    finished: false
  };

  const elements = {
    date: document.querySelector("#chapter-date"),
    count: document.querySelector("#chapter-count"),
    progress: document.querySelector("#progress-fill"),
    location: document.querySelector("#chapter-location"),
    title: document.querySelector("#chapter-title"),
    text: document.querySelector("#chapter-text"),
    outcome: document.querySelector("#outcome-text"),
    choices: document.querySelector("#choices")
  };

  function updateStats() {
    for (const name of statNames) {
      const value = state.stats[name];
      document.querySelector(`#${name}-value`).textContent =
        state.chapter < 0 ? "—" : `${value} / 5`;
      document.querySelector(`#${name}-bar`).style.width =
        state.chapter < 0 ? "0%" : `${value * 20}%`;
    }
  }

  function makeButton(label, onClick, primary = false) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    if (primary) button.className = "primary-button";
    button.addEventListener("click", onClick);
    return button;
  }

  function startStory() {
    state.chapter = 0;
    state.waiting = false;
    renderChapter();
  }

  function choose(choice) {
    if (state.waiting || state.finished) return;
    state.waiting = true;

    for (const name of statNames) {
      const change = choice.effects[name] || 0;
      state.stats[name] = Math.max(0, Math.min(5, state.stats[name] + change));
    }

    elements.outcome.textContent = choice.result;
    elements.choices.replaceChildren(
      makeButton(
        state.chapter === chapters.length - 1 ? "Read the epilogue" : "Continue",
        state.chapter === chapters.length - 1 ? finishStory : nextChapter,
        true
      )
    );
    updateStats();
  }

  function nextChapter() {
    state.chapter += 1;
    state.waiting = false;
    renderChapter();
  }

  function finishStory() {
    state.finished = true;
    const { solidarity, trust, morale } = state.stats;
    const strong = [solidarity, trust, morale].filter((value) => value >= 4).length;
    let ending;

    if (strong === 3) {
      ending = "Your committee leaves behind a sturdy web of neighbors who know one another by name. This is no shield against dictatorship, and the story does not pretend otherwise. It is a record of people making room for dignity, care, and a little stubborn humor when the future was closing in.";
    } else if (solidarity >= 4 || trust >= 4) {
      ending = "The committee's work survives in the relationships it built: a shared meal, a remembered promise, a name passed to someone who can help. The political crisis is larger than this room. The people in it still matter to one another.";
    } else {
      ending = "The committee cannot hold every alliance together, and no small group could decide the country's fate alone. It leaves behind a few useful habits: check on the neighbors, write things down, share what you can, and never let the tea trolley set the meeting agenda.";
    }

    elements.date.textContent = "Epilogue";
    elements.count.textContent = "The meeting adjourns";
    elements.progress.style.width = "100%";
    elements.location.textContent = "A fictional account, with real stakes";
    elements.title.textContent = "What the minutes remember";
    elements.text.textContent = ending;
    elements.outcome.textContent = "";
    elements.choices.replaceChildren(
      makeButton("Start again", resetStory, true)
    );
  }

  function renderChapter() {
    const chapter = chapters[state.chapter];
    elements.date.textContent = chapter.date;
    elements.count.textContent = `Chapter ${state.chapter + 1} of ${chapters.length}`;
    elements.progress.style.width = `${(state.chapter / chapters.length) * 100}%`;
    elements.location.textContent = chapter.location;
    elements.title.textContent = chapter.title;
    elements.text.textContent = chapter.text;
    elements.outcome.textContent = "";
    elements.choices.replaceChildren(
      ...chapter.choices.map((choice) =>
        makeButton(choice.label, () => choose(choice))
      )
    );
    updateStats();
  }

  function resetStory() {
    state.chapter = -1;
    state.stats = { solidarity: 2, trust: 2, morale: 2 };
    state.waiting = false;
    state.finished = false;
    elements.date.textContent = "A story in five chapters";
    elements.count.textContent = "Ready when you are";
    elements.progress.style.width = "0%";
    elements.location.textContent = "";
    elements.title.textContent = "The committee is in session";
    elements.text.textContent = "The rent is due, the winter is not letting up, and someone has brought a whole tin of biscuits to a meeting that was supposed to last ten minutes. The choices are yours.";
    elements.outcome.textContent = "";
    elements.choices.replaceChildren(
      makeButton("Begin the story", startStory, true)
    );
    updateStats();
  }

  document.querySelector("#start-button").addEventListener("click", startStory);
  updateStats();
})();
