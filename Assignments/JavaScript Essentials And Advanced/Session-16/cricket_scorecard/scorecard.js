const batters = [
  { name: "Parth", runs: 45, balls: 30 },
  { name: "Rahul", runs: 35, balls: 25 },
  { name: "Amit", runs: 28, balls: 20 },
  { name: "Vijay", runs: 30, balls: 22 },
  { name: "Karan", runs: 12, balls: 10 },
  { name: "Jay", runs: 18, balls: 15 },
  { name: "Rohit", runs: 8, balls: 7 },
  { name: "Dev", runs: 22, balls: 18 },
  { name: "Nirav", runs: 5, balls: 6 },
  { name: "Raj", runs: 7, balls: 5 },
  { name: "Meet", runs: 10, balls: 8 },
];

const scoreTable = document.getElementById("scoreTable");

scoreTable.innerHTML = batters
  .map((p) => {
    const strikeRate = ((p.runs / p.balls) * 100).toFixed(1);

    return `
        <tr>
            <td>${p.name}</td>
            <td>${p.runs}</td>
            <td>${p.balls}</td>
            <td>${strikeRate}</td>
        </tr>
    `;
  })
  .join("");

const players30Plus = batters.filter((p) => p.runs >= 30);

const totalRuns = batters.reduce((sum, p) => sum + p.runs, 0);

document.getElementById("summary").innerHTML =
  `Players with 30+: ${players30Plus.length} | Team total: ${totalRuns}`;

function searchBatter() {
  const searchName = document
    .getElementById("searchBox")
    .value.trim()
    .toLowerCase();

  const batter = batters.find((p) => p.name.toLowerCase() === searchName);

  if (batter) {
    document.getElementById("findStatus").innerHTML =
      `Found: ${batter.name} - ${batter.runs} runs`;
  } else {
    document.getElementById("findStatus").innerHTML = "Batter not found";
  }
}

const century = batters.some((p) => p.runs >= 100);

document.getElementById("centuryStatus").innerHTML = century
  ? "Century: Yes"
  : "Century: No";

const allFacedBall = batters.every((p) => p.balls >= 1);

document.getElementById("ballsStatus").innerHTML = allFacedBall
  ? "All batters faced at least one ball: Yes"
  : "All batters faced at least one ball: No";

const totalRunsAlt = batters
  .map((p) => p.runs)
  .reduce((sum, runs) => sum + runs, 0);

console.log("Total using reduce():", totalRuns);
console.log("Alternative total:", totalRunsAlt);

console.log(totalRuns === totalRunsAlt ? "Match" : "Mismatch");
