React doesn't have an infinite canvas SDK that's particularly usable.
Notable exception at time of writing in October 2025 is [tldraw.com](https://tldraw.com), which is really slick and usable!

They know this, so they charge $6,000 a year for it if you intend to use it in any kind of serious capacity. (They say it's only for commercial use, but have clarified even _unreleased internal tools_ count.)

I understand people have to make their money and they _did_ do a lot of the work, but it always sits wrong with me when code started as MIT, takes in issues and pull rqeusts, and then one day heavily restricts usage. This one's even worse. They'll _still_ take your pull requests and pump it right into their paid product offering.

Their original version is still MIT and still available presently [github tldraw/tldraw-v1](https://github.com/tldraw/tldraw-v1). It's even still online on their site [old.tldraw.com](https://old.tldraw.com).

Unfortunately, they've overwritten their old package on npm (@tldraw/tldraw) with the new license restricted one, so you can't use this without building it from source.
I'm rexporting it and attempting to modernize/make it more modular.

For posterity, I'm mirroring their original examples and packages while adding the new ones for this revitalization, namely the "draw-stuff" package (what gets published to NPM)
and the [example implementation](https://github.com/averylostnomad/draw-stuff/examples/draw-stuff)

---

## Changes to Base tldraw-v1

### Interface comes with minimal UI

The old TLDraw made a LOT of assumptions for you about what you wanted to do with their editor.
Some good, some bad.

For example, the original <TLDraw> component comes with static context menu options that are not changeable. Frankly, a baffling choice.
