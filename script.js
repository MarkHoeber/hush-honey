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

  let stopPlaying = null; // puts the picture back on whichever video is playing

  // Fills a frame with the video's picture and a play button
  const showPicture = (screen, { title, youtube }, drawing, soonText) => {
    const id = videoId(youtube);
    if (!id) {
      screen.replaceChildren(el("img", { src: drawing, alt: "" }), el("span", { className: "soon" }, soonText));
      return;
    }
    // YouTube's largest picture, else its standard one, else the drawing.
    // For a picture it doesn't have, YouTube sends a tiny grey one, 120 wide.
    const sources = [`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`, `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, drawing];
    const picture = el("img", { alt: "", loading: "lazy" });
    const next = () => { if (sources.length) picture.src = sources.shift(); };
    picture.onerror = next;
    picture.onload = () => { if (picture.naturalWidth === 120) next(); };
    next();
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

  // Shorts
  SHORTS.forEach((short, i) => {
    const screen = el("div", { className: "screen" });
    showPicture(screen, { ...short, title: short.title || `Hush Honey clip ${i + 1}` }, "images/stage.svg", "Coming soon");
    const item = el("li", {}, screen);
    if (short.title) item.append(el("p", {}, short.title));
    $("short-list").append(item);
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
  $("show-note").hidden = !upcoming.some((show) => show.sample);

  // Booking form: sent through FormSubmit without leaving the page
  const form = $("inquiry-form");
  const send = form.querySelector("[type=submit]");
  const address = form.action.split("/").pop();
  form.onsubmit = async (event) => {
    event.preventDefault();
    if (send.disabled) return;
    const fields = Object.fromEntries(new FormData(form));
    $("inquiry-error").hidden = true;
    send.disabled = true;
    send.textContent = "Sending…";
    try {
      const reply = await fetch(`https://formsubmit.co/ajax/${address}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...fields, _replyto: fields.email, _subject: `Booking inquiry from ${fields.name}`, _template: "table" }),
        signal: AbortSignal.timeout(20000),
      });
      const result = await reply.json();
      if (!reply.ok || String(result.success) !== "true") throw new Error(result.message);
      form.hidden = true;
      $("inquiry-sent").hidden = false;
      $("inquiry-sent").focus();
    } catch (error) {
      console.warn("The inquiry was not sent:", error.message);
      $("inquiry-error").textContent = `Sorry, we couldn't confirm that your message was sent. Please try again, or email us at ${address}.`;
      $("inquiry-error").hidden = false;
      form.lastElementChild.scrollIntoView({ block: "nearest" });
    } finally {
      send.disabled = false;
      send.textContent = "Inquire";
    }
  };
}
