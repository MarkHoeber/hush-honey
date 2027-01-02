// Draws the shorts, songs and shows from the lists in the content folder.
// To change what the page says, edit those lists, not this file.
{
  const $ = (id) => document.getElementById(id);

  // el("p", { className: "now" }, "text", anotherElement)
  const el = (tag, props = {}, ...children) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  };

  // The 11-character id from any kind of YouTube link, or null
  const videoId = (link) => {
    const text = (link || "").trim();
    const found = text.match(/(?:youtu\.be\/|[?&]v=|\/(?:shorts|embed|live)\/)([\w-]{11})(?![\w-])/);
    return found ? found[1] : /^[\w-]{11}$/.test(text) ? text : null;
  };

  // Icon links. The drawings are from Simple Icons (simpleicons.org), free to use.
  const icons = {
    Facebook: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
    Instagram: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
    YouTube: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  };
  for (const place of document.querySelectorAll(".social")) {
    for (const [name, address] of Object.entries(LINKS)) {
      const url = address.trim();
      // Without an address, the icon shows but isn't a link
      const link = url ? el("a", { href: url, title: name, target: "_blank", rel: "noopener" }) : el("span", { title: `${name} (coming soon)` });
      if (!url) link.setAttribute("role", "img");
      link.setAttribute("aria-label", url ? `Hush Honey on ${name} (opens in a new tab)` : `${name}, coming soon`);
      link.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[name]}"/></svg>`;
      place.append(link);
    }
  }

  let stopPlaying = null; // puts the picture back on whichever video is playing

  // Fills a frame with the video's picture and a play button
  const showPicture = (screen, { title, youtube }, drawing, soonText) => {
    const id = videoId(youtube);
    if (!id) {
      screen.replaceChildren(el("img", { src: drawing, alt: "" }), el("span", { className: "soon" }, soonText));
      return;
    }
    // Shorts have a tall picture of their own. If YouTube lacks one picture, try the next.
    // A missing one can arrive as a grey stand-in, 120 pixels wide.
    const sources = [`https://i.ytimg.com/vi/${id}/hqdefault.jpg`, drawing];
    sources.unshift(`https://i.ytimg.com/vi/${id}/${screen.classList.contains("tall") ? "oardefault" : "maxresdefault"}.jpg`);
    const picture = el("img", { alt: "", loading: "lazy" });
    picture.onerror = () => { if (sources.length) picture.src = sources.shift(); };
    picture.onload = () => { if (picture.naturalWidth === 120) picture.onerror(); };
    picture.onerror();
    const button = el("button", { className: "play", type: "button", ariaLabel: `Play ${title}` });
    button.onclick = () => play(screen, title, id, () => showPicture(screen, { title, youtube }, drawing, soonText));
    screen.replaceChildren(picture, button);
  };

  // Swaps the picture for YouTube's player, stopping any other video first
  const play = (screen, title, id, putBack) => {
    if (stopPlaying) stopPlaying();
    stopPlaying = putBack;
    const player = el("iframe", {
      title,
      allow: "autoplay; encrypted-media; picture-in-picture; fullscreen",
      referrerPolicy: "strict-origin-when-cross-origin",
      src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`,
    });
    screen.replaceChildren(player);
    player.focus({ preventScroll: true });
  };

  // A shadow under the top bar once the page has scrolled
  const topBar = document.querySelector(".top");
  const shade = () => topBar.classList.toggle("stuck", scrollY > 10);
  addEventListener("scroll", shade, { passive: true });
  shade();

  // The video in the opening banner
  showPicture($("reel"), $("reel").dataset, "images/stage.svg", "Video coming soon");

  // Shorts
  SHORTS.forEach((short, i) => {
    const screen = el("div", { className: "screen tall" });
    showPicture(screen, short, `images/short-${(i % 5) + 1}.svg`, "Coming soon");
    $("short-list").append(el("li", {}, screen, el("p", {}, short.title)));
  });
  $("shorts").hidden = !SHORTS.length;

  // Full songs
  const choose = (song, chosen) => {
    if (stopPlaying) stopPlaying();
    stopPlaying = null;
    $("now-title").textContent = song.title;
    $("now-where").textContent = song.where || "";
    for (const button of $("song-list").querySelectorAll("button")) button.ariaPressed = String(button === chosen);
    showPicture($("screen"), song, "images/stage.svg", "Video coming soon");
  };
  const songButtons = SONGS.map((song) => {
    const button = el("button", { type: "button" },
      el("span", {}, el("strong", {}, song.title), el("small", {}, song.where || "")),
      el("span", { className: "length" }, song.length || ""));
    button.onclick = () => {
      choose(song, button);
      $("screen").querySelector(".play")?.click();
      $("player").scrollIntoView({ block: "nearest" });
    };
    $("song-list").append(el("li", {}, button));
    return button;
  });
  if (SONGS.length) choose(SONGS[0], songButtons[0]);
  $("songs").hidden = !SONGS.length;

  // Shows: today's and later, soonest first
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const day = (date) => { const [y, m, d] = date.split("-").map(Number); return new Date(y, m - 1, d); };
  const upcoming = SHOWS.filter((show) => day(show.date) >= today).sort((a, b) => day(a.date) - day(b.date));
  for (const show of upcoming) {
    const date = day(show.date).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }).replace(",", "");
    const row = el("li", {},
      el("time", { dateTime: show.date }, date),
      el("div", { className: "place" }, el("strong", {}, show.venue), show.town || ""),
      el("div", { className: "hour" }, show.time || ""));
    if (show.link) row.append(el("a", { className: "button", href: show.link, ariaLabel: `Details for ${date}, ${show.venue}` }, "Details"));
    $("show-list").append(row);
  }
  if (!upcoming.length) $("show-list").append(el("li", {}, "No shows on the calendar right now. Check back soon."));

  // Forms: sent through FormSubmit without leaving the page. `name` is the start of the ids in
  // index.html, `extras` adds the email's subject, and `check` returns what is wrong, if anything.
  const setUpForm = (name, { extras, failed, check = () => "" }) => {
    const form = $(`${name}-form`);
    const error = $(`${name}-error`);
    const send = form.querySelector("[type=submit]");
    const label = send.textContent;
    const code = form.action.split("/").pop();
    const showError = (message) => {
      error.textContent = message;
      error.hidden = !message;
    };
    form.onsubmit = async (event) => {
      event.preventDefault();
      if (send.disabled) return;
      const problem = check(form);
      showError(problem);
      if (problem) return;
      const fields = Object.fromEntries(new FormData(form));
      send.disabled = true;
      send.textContent = "Sending…";
      try {
        const reply = await fetch(`https://formsubmit.co/ajax/${code}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...fields, _replyto: fields.email, _template: "table", ...extras(fields) }),
          signal: AbortSignal.timeout(20000),
        });
        const result = await reply.json();
        if (!reply.ok || String(result.success) !== "true") throw new Error(result.message);
        form.hidden = true;
        $(`${name}-sent`).hidden = false;
        $(`${name}-sent`).focus();
      } catch (problem) {
        console.warn(`The ${name} form was not sent:`, problem.message);
        showError(`${failed} Please try again, or message us on Facebook.`);
        send.scrollIntoView({ block: "nearest" });
      } finally {
        send.disabled = false;
        send.textContent = label;
      }
    };
  };

  setUpForm("inquiry", {
    extras: (fields) => ({ _subject: `Booking inquiry from ${fields.name}` }),
    failed: "Sorry, we couldn't confirm that your message was sent.",
  });

  // Email list. Browsers accept addresses like "name@gmail", so also ask for a full domain.
  const joinEmail = $("join-email");
  $("join-form").noValidate = true;
  setUpForm("join", {
    extras: (fields) => ({ _subject: `Email list signup: ${fields.email}` }),
    failed: "Sorry, we couldn't confirm your signup.",
    check: () => {
      const problem = !joinEmail.value.trim() ? "Please enter your email address."
        : !joinEmail.validity.valid || !/\.[a-z0-9-]{2,}$/i.test(joinEmail.value.trim()) ? "Please enter a full email address, like name@example.com."
        : "";
      joinEmail.setAttribute("aria-invalid", String(Boolean(problem)));
      if (problem) joinEmail.focus();
      return problem;
    },
  });
  joinEmail.oninput = () => {
    joinEmail.removeAttribute("aria-invalid");
    $("join-error").hidden = true;
  };
}
