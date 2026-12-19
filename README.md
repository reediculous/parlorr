# parlorr

Minimal static site for the band parlorr.

## Run locally

```powershell
python -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080).

Language follows the browser: Russian if the primary language starts with `ru`, otherwise English. Override with `?lang=ru` or `?lang=en`.

## Later

- Drop `assets/logo.svg` and swap it in for the `parlorr` wordmark.
- Add gallery photos and videos in `gallery.html`.
- Social URLs live in `js/config.js` and `links.txt`.
- Copy lives in `js/i18n.js`.
