# Save The Dog · Playable Ads prototype

Browser demo: <https://huudiep207.github.io/playableads/>

The portfolio project card links here. Press **Chơi toàn màn hình** to load the game. The player requests fullscreen and landscape orientation when the browser permits it. When orientation locking is unavailable, the iframe is rendered in a rotated landscape viewport; touch coordinates are mapped by the browser. Rotate the device normally to remove that fallback. The exit button unloads the game.

`game/` contains a Cocos Creator **3.8.8 Web Mobile release build** with three levels, beginning at level 1. Assets and scripts use relative URLs so the build can run under this GitHub Pages subdirectory. Keep `.nojekyll` at the repository root.

To update the demo, build the Cocos source project for Web Mobile with debug/source maps disabled, orientation **Auto**, and the release start level set to 1. Replace the complete `game/` directory with the new build, including its hashed assets and import map. Update the thumbnail at `assets/images/save-the-dog-demo.jpg` if the gameplay changes. The original Cocos source project is maintained separately.

This is a portfolio-hosted prototype, not an ad-network-certified package. MRAID/network-specific packaging is a separate integration step.

The player detects failed or stalled startup and offers a retry. Bump the player asset query version and `buildVersion` in `player.js` when publishing a changed build. The previous release's hashed bootstrap files are retained so cached clients can finish loading during rollout.
