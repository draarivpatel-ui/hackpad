const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const exists = (file) => fs.existsSync(path.join(root, file));

test("workbench download links resolve to committed artifacts", () => {
  const html = read("index.html");
  const links = [...html.matchAll(/href="([^"]+)" download/g)].map((match) => match[1]);
  assert.deepEqual(links, [
    "pcb/gerbers/aarivpad-gerbers.zip",
    "pcb/aarivpad.kicad_pcb",
    "cad/aarivpad_case.scad",
    "firmware/code.py",
    "pcb/bom.csv"
  ]);
  for (const link of links) {
    assert.ok(exists(link), link);
    assert.ok(fs.statSync(path.join(root, link)).size > 100, link);
  }
});

test("simulator and firmware keep the three layer nine key contract", () => {
  const html = read("index.html");
  const firmware = read("firmware/code.py");
  assert.equal((html.match(/\{ sw: "SW/g) || []).length, 27);
  for (const layer of ["L0: GIT / TERM", "L1: MEDIA / RGB", "L2: KICAD / CAD"]) {
    assert.ok(html.includes(layer), layer);
    assert.ok(firmware.includes(layer), layer);
  }
  assert.equal((firmware.match(/KC\.TO\(/g) || []).length, 3);
  for (const pin of ["board.D0", "board.D1", "board.D2", "board.D3", "board.D6", "board.D7", "board.D8", "board.D9", "board.D10"]) {
    assert.ok(firmware.includes(pin), pin);
  }
  assert.ok(firmware.includes("DiodeOrientation.COL2ROW"));
  assert.ok(firmware.includes("num_pixels=4"));
});

test("pcb, cad and fabrication artifacts are complete", () => {
  for (const file of [
    "pcb/aarivpad.kicad_pcb",
    "pcb/aarivpad.kicad_pro",
    "pcb/aarivpad.kicad_sch",
    "cad/aarivpad_case.scad",
    "cad/bottom_case.stl",
    "cad/encoder_knob.stl",
    "cad/switch_plate.stl",
    "pcb/gerbers/aarivpad-gerbers.zip"
  ]) {
    assert.ok(exists(file), file);
  }
  for (const layer of ["F_Cu.gtl", "B_Cu.gbl", "F_Mask.gts", "B_Mask.gbs", "F_SilkS.gto", "B_SilkS.gbo", "Edge_Cuts.gm1"]) {
    assert.ok(exists(`pcb/gerbers/aarivpad-${layer}`), layer);
  }
  const bomRows = read("pcb/bom.csv").trim().split("\n");
  assert.equal(bomRows.length - 1, 8);
  assert.ok(bomRows[0].startsWith("Reference,Quantity,Value,Footprint"));
});

test("hardware text files do not contain machine-local paths", () => {
  const extensions = new Set([".html", ".py", ".scad", ".csv", ".kicad_pcb", ".kicad_pro", ".kicad_sch", ".md", ".json", ".yml"]);
  const pending = [root];
  const files = [];
  while (pending.length) {
    const current = pending.pop();
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      if (entry.name === ".git" || entry.name === "node_modules") continue;
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) pending.push(full);
      else if (extensions.has(path.extname(entry.name))) files.push(full);
    }
  }
  assert.ok(files.length > 8);
  for (const file of files) {
    assert.ok(!read(path.relative(root, file)).includes("/Users/"), path.relative(root, file));
  }
});
