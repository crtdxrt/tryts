<script>
  // Make sure Ruffle is loaded
  window.RufflePlayer = window.RufflePlayer || {};

  // Get the newest Ruffle player
  const ruffle = window.RufflePlayer.newest();

  // Create a container for the player
  const container = document.getElementById("ruffle-container");
  const player = ruffle.createPlayer();
  container.appendChild(player);

  // Load your SWF file
  player.load("game.swf"); // replace with your local SWF path
</script>
