// src/engine-bundle.js
function createEngine() {
  let flask;
  const AC = {}, S = null;
  const C = {
    H: ["H\u207A", "\u6C22\u79BB\u5B50", 0, "\u9633"],
    Ag: ["Ag\u207A", "\u94F6\u79BB\u5B50", 220, "\u9633"],
    Ba: ["Ba\xB2\u207A", "\u94A1\u79BB\u5B50", 140, "\u9633"],
    Ca: ["Ca\xB2\u207A", "\u9499\u79BB\u5B50", 65, "\u9633"],
    Cu: ["Cu\xB2\u207A", "\u94DC\u79BB\u5B50", 200, "\u9633"],
    Fe: ["Fe\xB3\u207A", "\u94C1\u79BB\u5B50", 28, "\u9633"],
    NH4: ["NH\u2084\u207A", "\u94F5\u6839", 260, "\u9633"],
    OH: ["OH\u207B", "\u6C22\u6C27\u6839", 275, "\u9634"],
    Cl: ["Cl\u207B", "\u6C2F\u79BB\u5B50", 100, "\u9634"],
    SO4: ["SO\u2084\xB2\u207B", "\u786B\u9178\u6839", 48, "\u9634"],
    CO3: ["CO\u2083\xB2\u207B", "\u78B3\u9178\u6839", 170, "\u9634"],
    I: ["I\u207B", "\u7898\u79BB\u5B50", 300, "\u9634"],
    NO3: ["NO\u2083\u207B", "\u785D\u9178\u6839", 250, "\u9634"],
    K: ["K\u207A", "\u94BE\u79BB\u5B50", 275, "\u9633"],
    Mg: ["Mg\xB2\u207A", "\u9541\u79BB\u5B50", 155, "\u9633"],
    Al: ["Al\xB3\u207A", "\u94DD\u79BB\u5B50", 205, "\u9633"],
    Pb: ["Pb\xB2\u207A", "\u94C5\u79BB\u5B50", 230, "\u9633"],
    S: ["S\xB2\u207B", "\u786B\u79BB\u5B50", 55, "\u9634"],
    SO3: ["SO\u2083\xB2\u207B", "\u4E9A\u786B\u9178\u6839", 70, "\u9634"],
    HCO3: ["HCO\u2083\u207B", "\u78B3\u9178\u6C22\u6839", 180, "\u9634"],
    SCN: ["SCN\u207B", "\u786B\u6C30\u6839", 350, "\u9634"],
    PO4: ["PO\u2084\xB3\u207B", "\u78F7\u9178\u6839", 30, "\u9634"],
    NaCl: ["NaCl", "\u751F\u7406\u76D0\u6C34", 185, "\u5316\u5408\u7269"],
    NaOH: ["NaOH", "\u6C22\u6C27\u5316\u94A0", 285, "\u5316\u5408\u7269"],
    HCl: ["HCl", "\u76D0\u9178", 90, "\u5316\u5408\u7269"],
    H2SO4: ["H\u2082SO\u2084", "\u786B\u9178", 35, "\u5316\u5408\u7269"],
    Na2CO3: ["Na\u2082CO\u2083", "\u78B3\u9178\u94A0", 160, "\u5316\u5408\u7269"],
    BaCl2: ["BaCl\u2082", "\u6C2F\u5316\u94A1", 130, "\u5316\u5408\u7269"],
    AgNO3: ["AgNO\u2083", "\u785D\u9178\u94F6", 225, "\u5316\u5408\u7269"],
    CuSO4: ["CuSO\u2084", "\u786B\u9178\u94DC", 205, "\u5316\u5408\u7269"],
    CaCl2: ["CaCl\u2082", "\u6C2F\u5316\u9499", 75, "\u5316\u5408\u7269"],
    FeCl3: ["FeCl\u2083", "\u6C2F\u5316\u94C1", 20, "\u5316\u5408\u7269"],
    KI: ["KI", "\u7898\u5316\u94BE", 310, "\u5316\u5408\u7269"],
    NH4Cl: ["NH\u2084Cl", "\u6C2F\u5316\u94F5", 255, "\u5316\u5408\u7269"],
    CO2: ["CO\u2082", "\u4E8C\u6C27\u5316\u78B3", 175, "\u6C14\u4F53"],
    Na: ["Na", "\u94A0", 45, "\u5355\u8D28"],
    Zn: ["Zn", "\u950C", 210, "\u5355\u8D28"],
    EV: ["\u0394", "\u84B8\u53D1", 15, "\u64CD\u4F5C"],
    FL: ["\u25BD", "\u8FC7\u6EE4", 190, "\u64CD\u4F5C"]
  };
  const RARE = ["Na", "EV", "FL", "Ag", "AgNO3", "H2SO4"];
  const COMP = { NaCl: ["Na", "Cl"], NaOH: ["Na", "OH"], HCl: ["H", "Cl"], H2SO4: ["H", "SO4"], Na2CO3: ["Na", "CO3"], BaCl2: ["Ba", "Cl"], AgNO3: ["Ag", "NO3"], CuSO4: ["Cu", "SO4"], CaCl2: ["Ca", "Cl"], FeCl3: ["Fe", "Cl"], KI: ["K", "I"], NH4Cl: ["NH4", "Cl"] };
  const SYNTH = { H2SO4: ["H", "H", "SO4"], HCl: ["H", "Cl"], NaOH: ["Na", "OH"], NaCl: ["Na", "Cl"], Na2CO3: ["Na", "Na", "CO3"], BaCl2: ["Ba", "Cl", "Cl"], AgNO3: ["Ag", "NO3"], CuSO4: ["Cu", "SO4"], CaCl2: ["Ca", "Cl", "Cl"], KI: ["K", "I"], NH4Cl: ["NH4", "Cl"] };
  const synthOf = (keys) => Object.keys(SYNTH).find((k) => SYNTH[k].length == keys.length && [...SYNTH[k]].sort().join() == [...keys].sort().join());
  const SPEC = { Na: "Na\u207A", Zn: "Zn\xB2\u207A" };
  const POOL = "H H H OH OH OH Ag Ag Ba Ba Ca Ca Cu Cu Fe NH4 Cl Cl Cl SO4 SO4 CO3 CO3 CO3 I Na Zn EV EV FL FL NaCl NaCl NaCl NaOH NaOH HCl HCl H2SO4 Na2CO3 Na2CO3 BaCl2 AgNO3 CuSO4 CaCl2 FeCl3 KI NH4Cl CO2 CO2 K NO3 NO3 Mg Mg Al Al Pb Pb S S SO3 SO3 HCO3 HCO3 SCN SCN PO4 PO4".split(" ");
  const atoms = (k) => /^(EV|FL|HT|IG|HI|CAT|LT|EL|ICE|RT|PU|PD)$/.test(k) ? [] : [...k.matchAll(/([A-Z][a-z]?)(\d?)/g)].flatMap((m) => Array(+m[2] || 1).fill(m[1]));
  const IR = [
    ["H", "OH", "H\u207A+OH\u207B \u2192 H\u2082O", { h: 10 }, "", "", "water"],
    ["H", "CO3", "2H\u207A+CO\u2083\xB2\u207B \u2192 H\u2082O+CO\u2082\u2191", { d: 9 }, "", "", "bubble"],
    ["NH4", "OH", "NH\u2084\u207A+OH\u207B \u2014\u0394\u2192 NH\u2083\u2191+H\u2082O", { p: 4 }, "", "", "gas"],
    ["Ag", "Cl", "Ag\u207A+Cl\u207B \u2192 AgCl\u2193", { d: 6, q: 1 }, "AgCl", "#ffffff", "crystal"],
    ["Ag", "I", "Ag\u207A+I\u207B \u2192 AgI\u2193", { d: 9, q: 1 }, "AgI", "#ffe25a", "crystal"],
    ["Ag", "CO3", "2Ag\u207A+CO\u2083\xB2\u207B \u2192 Ag\u2082CO\u2083\u2193", { d: 7 }, "Ag\u2082CO\u2083", "#f3e7b0", "crystal"],
    ["Ba", "SO4", "Ba\xB2\u207A+SO\u2084\xB2\u207B \u2192 BaSO\u2084\u2193", { d: 10 }, "BaSO\u2084", "#f4f8ff", "crystal"],
    ["Ba", "CO3", "Ba\xB2\u207A+CO\u2083\xB2\u207B \u2192 BaCO\u2083\u2193", { s: 9 }, "BaCO\u2083", "#dde8ff", "crystal"],
    ["Ca", "CO3", "Ca\xB2\u207A+CO\u2083\xB2\u207B \u2192 CaCO\u2083\u2193", { s: 11 }, "CaCO\u2083", "#e8e2d0", "crystal"],
    ["Cu", "OH", "Cu\xB2\u207A+2OH\u207B \u2192 Cu(OH)\u2082\u2193", { s: 6, d: 4 }, "Cu(OH)\u2082", "#3aa8ff", "water"],
    ["Fe", "OH", "Fe\xB3\u207A+3OH\u207B \u2192 Fe(OH)\u2083\u2193", { d: 7, b: 2 }, "Fe(OH)\u2083", "#c8602a", "fire"]
  ];
  IR.push(
    ["Mg", "OH", "Mg\xB2\u207A+2OH\u207B \u2192 Mg(OH)\u2082\u2193", { s: 8 }, "Mg(OH)\u2082", "#f0f4ff", "crystal"],
    ["Al", "OH", "Al\xB3\u207A+3OH\u207B \u2192 Al(OH)\u2083\u2193", { s: 7, h: 4 }, "Al(OH)\u2083", "#e6f0ee", "water"],
    ["Al", "CO3", "2Al\xB3\u207A+3CO\u2083\xB2\u207B+3H\u2082O \u2192 2Al(OH)\u2083\u2193+3CO\u2082\u2191", { d: 11 }, "Al(OH)\u2083", "#e6f0ee", "bubble"],
    ["Al", "HCO3", "Al\xB3\u207A+3HCO\u2083\u207B \u2192 Al(OH)\u2083\u2193+3CO\u2082\u2191", { d: 10 }, "Al(OH)\u2083", "#e6f0ee", "bubble"],
    ["Pb", "I", "Pb\xB2\u207A+2I\u207B \u2192 PbI\u2082\u2193", { d: 10 }, "PbI\u2082", "#ffd21a", "crystal"],
    ["Pb", "SO4", "Pb\xB2\u207A+SO\u2084\xB2\u207B \u2192 PbSO\u2084\u2193", { d: 8 }, "PbSO\u2084", "#f2f2f2", "crystal"],
    ["Pb", "S", "Pb\xB2\u207A+S\xB2\u207B \u2192 PbS\u2193", { d: 9, p: 1 }, "PbS", "#3a3a42", "crystal"],
    ["Cu", "S", "Cu\xB2\u207A+S\xB2\u207B \u2192 CuS\u2193", { d: 9 }, "CuS", "#2a2c38", "crystal"],
    ["Ag", "S", "2Ag\u207A+S\xB2\u207B \u2192 Ag\u2082S\u2193", { d: 9, q: 1 }, "Ag\u2082S", "#34302c", "crystal"],
    ["H", "S", "2H\u207A+S\xB2\u207B \u2192 H\u2082S\u2191", { p: 4 }, "", "", "gas"],
    ["H", "SO3", "2H\u207A+SO\u2083\xB2\u207B \u2192 H\u2082O+SO\u2082\u2191", { d: 4, p: 3 }, "", "", "gas"],
    ["H", "HCO3", "H\u207A+HCO\u2083\u207B \u2192 H\u2082O+CO\u2082\u2191", { d: 8 }, "", "", "bubble"],
    ["HCO3", "OH", "HCO\u2083\u207B+OH\u207B \u2192 CO\u2083\xB2\u207B+H\u2082O", { h: 6, r: 2 }, "", "", "water", "CO3"],
    ["Fe", "SCN", "Fe\xB3\u207A+3SCN\u207B \u2192 Fe(SCN)\u2083", { d: 8, b: 2 }, "", "", "boom"],
    ["Ag", "SCN", "Ag\u207A+SCN\u207B \u2192 AgSCN\u2193", { d: 7 }, "AgSCN", "#ffffff", "crystal"],
    ["Ag", "PO4", "3Ag\u207A+PO\u2084\xB3\u207B \u2192 Ag\u2083PO\u2084\u2193", { d: 9 }, "Ag\u2083PO\u2084", "#ffe25a", "crystal"],
    ["Ca", "PO4", "3Ca\xB2\u207A+2PO\u2084\xB3\u207B \u2192 Ca\u2083(PO\u2084)\u2082\u2193", { s: 12 }, "Ca\u2083(PO\u2084)\u2082", "#ece6da", "crystal"],
    ["Ba", "SO3", "Ba\xB2\u207A+SO\u2083\xB2\u207B \u2192 BaSO\u2083\u2193", { s: 9 }, "BaSO\u2083", "#eef2f8", "crystal"]
  );
  IR.push(
    // 补漏：瓶里能共存却本该反应的组合
    ["Pb", "CO3", "Pb\xB2\u207A+CO\u2083\xB2\u207B \u2192 PbCO\u2083\u2193", { d: 8 }, "PbCO\u2083", "#f0ece2", "crystal"],
    ["Pb", "OH", "Pb\xB2\u207A+2OH\u207B \u2192 Pb(OH)\u2082\u2193", { s: 7, d: 3 }, "Pb(OH)\u2082", "#e8e4da", "crystal"],
    ["Pb", "Cl", "Pb\xB2\u207A+2Cl\u207B \u2192 PbCl\u2082\u2193", { d: 6 }, "PbCl\u2082", "#f4f4f0", "crystal"],
    ["Pb", "PO4", "3Pb\xB2\u207A+2PO\u2084\xB3\u207B \u2192 Pb\u2083(PO\u2084)\u2082\u2193", { d: 10 }, "Pb\u2083(PO\u2084)\u2082", "#ece8dc", "crystal"],
    ["Cu", "CO3", "Cu\xB2\u207A+CO\u2083\xB2\u207B \u2192 CuCO\u2083\u2193", { d: 7, s: 4 }, "CuCO\u2083", "#3fae8a", "crystal"],
    ["Cu", "PO4", "3Cu\xB2\u207A+2PO\u2084\xB3\u207B \u2192 Cu\u2083(PO\u2084)\u2082\u2193", { d: 9 }, "Cu\u2083(PO\u2084)\u2082", "#4a9ec8", "crystal"],
    ["Fe", "CO3", "Fe\xB2\u207A+CO\u2083\xB2\u207B \u2192 FeCO\u2083\u2193", { d: 7, b: 1 }, "FeCO\u2083", "#b8a888", "crystal"],
    ["Fe", "PO4", "Fe\xB3\u207A+PO\u2084\xB3\u207B \u2192 FePO\u2084\u2193", { d: 8 }, "FePO\u2084", "#d8c8a0", "crystal"],
    ["Fe", "S", "2Fe\xB3\u207A+3S\xB2\u207B \u2192 Fe\u2082S\u2083\u2193", { d: 9, p: 1 }, "Fe\u2082S\u2083", "#3c3830", "crystal"],
    ["Al", "PO4", "Al\xB3\u207A+PO\u2084\xB3\u207B \u2192 AlPO\u2084\u2193", { s: 9 }, "AlPO\u2084", "#eef0e8", "crystal"],
    ["Mg", "CO3", "Mg\xB2\u207A+CO\u2083\xB2\u207B \u2192 MgCO\u2083\u2193", { s: 8 }, "MgCO\u2083", "#f2f0e8", "crystal"],
    ["Mg", "PO4", "3Mg\xB2\u207A+2PO\u2084\xB3\u207B \u2192 Mg\u2083(PO\u2084)\u2082\u2193", { s: 10 }, "Mg\u2083(PO\u2084)\u2082", "#eef2f4", "crystal"],
    ["Ba", "PO4", "3Ba\xB2\u207A+2PO\u2084\xB3\u207B \u2192 Ba\u2083(PO\u2084)\u2082\u2193", { d: 9 }, "Ba\u2083(PO\u2084)\u2082", "#eef0e6", "crystal"],
    ["Ca", "SO4", "Ca\xB2\u207A+SO\u2084\xB2\u207B \u2192 CaSO\u2084\u2193", { s: 7 }, "CaSO\u2084", "#f6f2e8", "crystal"],
    ["Zn", "OH", "Zn\xB2\u207A+2OH\u207B \u2192 Zn(OH)\u2082\u2193", { s: 8 }, "Zn(OH)\u2082", "#eef2f6", "crystal"],
    ["Zn", "S", "Zn\xB2\u207A+S\xB2\u207B \u2192 ZnS\u2193", { d: 8 }, "ZnS", "#f0ead8", "crystal"],
    ["Zn", "CO3", "Zn\xB2\u207A+CO\u2083\xB2\u207B \u2192 ZnCO\u2083\u2193", { s: 7, d: 3 }, "ZnCO\u2083", "#eef0ea", "crystal"],
    ["Ag", "OH", "2Ag\u207A+2OH\u207B \u2192 Ag\u2082O\u2193+H\u2082O", { d: 8, q: 1 }, "Ag\u2082O", "#4a3a30", "crystal"]
  );
  IR.push(
    // 溶解性表全覆盖：阳离子×阴离子逐对核对后补齐
    ["Ag", "SO4", "2Ag\u207A+SO\u2084\xB2\u207B \u2192 Ag\u2082SO\u2084\u2193", { d: 7, q: 1 }, "Ag\u2082SO\u2084", "#f2f0e8", "crystal"],
    ["Fe", "CO3", "2Fe\xB3\u207A+3CO\u2083\xB2\u207B+3H\u2082O \u2192 2Fe(OH)\u2083\u2193+3CO\u2082\u2191", { d: 11, b: 1 }, "Fe(OH)\u2083", "#c8602a", "bubble"],
    ["Ca", "OH", "Ca\xB2\u207A+2OH\u207B \u2192 Ca(OH)\u2082\u2193", { s: 7 }, "Ca(OH)\u2082", "#f4f2ea", "crystal"],
    ["Al", "S", "2Al\xB3\u207A+3S\xB2\u207B+6H\u2082O \u2192 2Al(OH)\u2083\u2193+3H\u2082S\u2191", { d: 9, p: 3 }, "Al(OH)\u2083", "#e6f0ee", "gas"],
    ["Ca", "SO3", "Ca\xB2\u207A+SO\u2083\xB2\u207B \u2192 CaSO\u2083\u2193", { s: 8 }, "CaSO\u2083", "#f0eee6", "crystal"],
    ["Zn", "SO3", "Zn\xB2\u207A+SO\u2083\xB2\u207B \u2192 ZnSO\u2083\u2193", { d: 7, s: 3 }, "ZnSO\u2083", "#eef0ea", "crystal"],
    ["Pb", "SO3", "Pb\xB2\u207A+SO\u2083\xB2\u207B \u2192 PbSO\u2083\u2193", { d: 8 }, "PbSO\u2083", "#f0ece0", "crystal"],
    ["Ag", "SO3", "2Ag\u207A+SO\u2083\xB2\u207B \u2192 Ag\u2082SO\u2083\u2193", { d: 7, q: 1 }, "Ag\u2082SO\u2083", "#f2efe6", "crystal"],
    ["Zn", "PO4", "3Zn\xB2\u207A+2PO\u2084\xB3\u207B \u2192 Zn\u2083(PO\u2084)\u2082\u2193", { s: 10 }, "Zn\u2083(PO\u2084)\u2082", "#eef2f0", "crystal"],
    ["Cu", "I", "2Cu\xB2\u207A+4I\u207B \u2192 2CuI\u2193+I\u2082", { d: 10 }, "CuI", "#e8e0cc", "crystal"],
    ["Cu", "SCN", "Cu\xB2\u207A+2SCN\u207B \u2192 Cu(SCN)\u2082\u2193", { d: 8 }, "Cu(SCN)\u2082", "#2c3430", "crystal"],
    ["Pb", "SCN", "Pb\xB2\u207A+2SCN\u207B \u2192 Pb(SCN)\u2082\u2193", { d: 7 }, "Pb(SCN)\u2082", "#f0ece2", "crystal"],
    ["Fe", "HCO3", "Fe\xB3\u207A+3HCO\u2083\u207B \u2192 Fe(OH)\u2083\u2193+3CO\u2082\u2191", { d: 10, b: 1 }, "Fe(OH)\u2083", "#c8602a", "bubble"],
    ["Cu", "HCO3", "Cu\xB2\u207A+2HCO\u2083\u207B \u2192 CuCO\u2083\u2193+CO\u2082\u2191+H\u2082O", { d: 8 }, "CuCO\u2083", "#3fae8a", "bubble"],
    ["Zn", "HCO3", "Zn\xB2\u207A+2HCO\u2083\u207B \u2192 ZnCO\u2083\u2193+CO\u2082\u2191+H\u2082O", { d: 7, s: 3 }, "ZnCO\u2083", "#eef0ea", "bubble"],
    ["Pb", "HCO3", "Pb\xB2\u207A+2HCO\u2083\u207B \u2192 PbCO\u2083\u2193+CO\u2082\u2191+H\u2082O", { d: 8 }, "PbCO\u2083", "#f0ece2", "bubble"]
  );
  IR.push(
    ["Al", "SO3", "2Al\xB3\u207A+3SO\u2083\xB2\u207B+3H\u2082O \u2192 2Al(OH)\u2083\u2193+3SO\u2082\u2191", { d: 9, p: 2 }, "Al(OH)\u2083", "#e6f0ee", "gas"],
    ["Ag", "HCO3", "2Ag\u207A+2HCO\u2083\u207B \u2192 Ag\u2082CO\u2083\u2193+CO\u2082\u2191+H\u2082O", { d: 8, q: 1 }, "Ag\u2082CO\u2083", "#f3e7b0", "bubble"],
    ["Fe", "I", "2Fe\xB3\u207A+2I\u207B \u2192 2Fe\xB2\u207A+I\u2082", { d: 9, b: 2 }, "", "", "boom"]
  );
  for (let i = IR.length; i--; ) {
    const r = IR[i];
    if (r[4] == "FeCO\u2083" || r[0] == "H" && r[1] == "CO3" || r[0] == "Cu" && /CO3/.test(r[1]) || r[0] == "Fe" && ["S", "I", "SCN"].includes(r[1])) IR.splice(i, 1);
  }
  IR.push(
    ["H", "CO3", "H\u207A+CO\u2083\xB2\u207B \u2192 HCO\u2083\u207B\uFF08\u7B2C\u4E00\u6B65\u65E0\u6C14\u6CE1\uFF09", { s: 4 }, "", "", "water", "HCO3"],
    ["H", "PO4", "H\u207A+PO\u2084\xB3\u207B \u2192 HPO\u2084\xB2\u207B", { s: 3 }, "", "", "water", "HPO4"],
    ["H", "AlO2", "AlO\u2082\u207B+H\u207A+H\u2082O \u2192 Al(OH)\u2083\u2193", { s: 6 }, "Al(OH)\u2083", "#e6f0ee", "water"],
    ["H", "ZnO2", "ZnO\u2082\xB2\u207B+2H\u207A \u2192 Zn(OH)\u2082\u2193", { s: 6 }, "Zn(OH)\u2082", "#eef2f6", "water"],
    ["Cu", "CO3", "2Cu\xB2\u207A+2CO\u2083\xB2\u207B+H\u2082O \u2192 Cu\u2082(OH)\u2082CO\u2083\u2193+CO\u2082\u2191", { d: 9 }, "Cu\u2082(OH)\u2082CO\u2083", "#2f9c78", "bubble"],
    ["Cu", "HCO3", "2Cu\xB2\u207A+4HCO\u2083\u207B \u2192 Cu\u2082(OH)\u2082CO\u2083\u2193+3CO\u2082\u2191+H\u2082O", { d: 9 }, "Cu\u2082(OH)\u2082CO\u2083", "#2f9c78", "bubble"],
    ["Fe", "S", "2Fe\xB3\u207A+S\xB2\u207B \u2192 2Fe\xB2\u207A+S\u2193", { d: 9 }, "S", "#f2dc5a", "flash", "Fe2"],
    ["Fe", "I", "2Fe\xB3\u207A+2I\u207B \u2192 2Fe\xB2\u207A+I\u2082", { d: 9, b: 2 }, "", "", "boom", ["Fe2", "I2"]],
    ["Fe", "SO3", "2Fe\xB3\u207A+SO\u2083\xB2\u207B+H\u2082O \u2192 2Fe\xB2\u207A+SO\u2084\xB2\u207B+2H\u207A", { d: 8 }, "", "", "flash", ["Fe2", "SO4"]],
    ["Fe", "SCN", "Fe\xB3\u207A+3SCN\u207B \u21CC Fe(SCN)\u2083\uFF08\u8840\u7EA2\u8272\uFF09", { d: 8, b: 2 }, "", "", "boom", "FeSCN"],
    ["Fe2", "OH", "Fe\xB2\u207A+2OH\u207B\u2192Fe(OH)\u2082\u2193\uFF0C\u9047O\u2082\u53D8\u7EA2\u8910Fe(OH)\u2083", { d: 7, b: 1 }, "Fe(OH)\u2083", "#c8602a", "crystal"],
    ["Fe2", "S", "Fe\xB2\u207A+S\xB2\u207B \u2192 FeS\u2193", { d: 8 }, "FeS", "#26241f", "crystal"],
    ["Fe2", "CO3", "Fe\xB2\u207A+CO\u2083\xB2\u207B \u2192 FeCO\u2083\u2193", { d: 7 }, "FeCO\u2083", "#b8b8a0", "crystal"]
  );
  Object.assign(C, { Fe2: ["Fe\xB2\u207A", "\u4E9A\u94C1\u79BB\u5B50", 110, "\u9633"], I2: ["I\u2082", "\u7898", 30, "\u4EA7\u7269"], FeSCN: ["Fe(SCN)\u2083", "\u786B\u6C30\u5316\u94C1", 355, "\u4EA7\u7269"], AlO2: ["AlO\u2082\u207B", "\u504F\u94DD\u9178\u6839", 190, "\u9634"], ZnO2: ["ZnO\u2082\xB2\u207B", "\u950C\u9178\u6839", 200, "\u9634"], HPO4: ["HPO\u2084\xB2\u207B", "\u78F7\u9178\u4E00\u6C22\u6839", 40, "\u9634"] });
  const DIS = { "Mg(OH)\u2082": ["Mg", "Mg(OH)\u2082+2H\u207A \u2192 Mg\xB2\u207A+2H\u2082O"], "Al(OH)\u2083": ["Al", "Al(OH)\u2083+3H\u207A \u2192 Al\xB3\u207A+3H\u2082O"], "CaCO\u2083": ["Ca", "CaCO\u2083+2H\u207A \u2192 Ca\xB2\u207A+H\u2082O+CO\u2082\u2191"], "BaCO\u2083": ["Ba", "BaCO\u2083+2H\u207A \u2192 Ba\xB2\u207A+H\u2082O+CO\u2082\u2191"], "Cu(OH)\u2082": ["Cu", "Cu(OH)\u2082+2H\u207A \u2192 Cu\xB2\u207A+2H\u2082O"], "Fe(OH)\u2083": ["Fe", "Fe(OH)\u2083+3H\u207A \u2192 Fe\xB3\u207A+3H\u2082O"], "PbCO\u2083": ["Pb", "PbCO\u2083+2H\u207A \u2192 Pb\xB2\u207A+H\u2082O+CO\u2082\u2191"], "MgCO\u2083": ["Mg", "MgCO\u2083+2H\u207A \u2192 Mg\xB2\u207A+H\u2082O+CO\u2082\u2191"], "ZnCO\u2083": ["Zn", "ZnCO\u2083+2H\u207A \u2192 Zn\xB2\u207A+H\u2082O+CO\u2082\u2191"], "Zn(OH)\u2082": ["Zn", "Zn(OH)\u2082+2H\u207A \u2192 Zn\xB2\u207A+2H\u2082O"], "Pb(OH)\u2082": ["Pb", "Pb(OH)\u2082+2H\u207A \u2192 Pb\xB2\u207A+2H\u2082O"] };
  const SALT = { "Ag SO4": "Ag\u2082SO\u2084", "Ba Cl": "BaCl\u2082", "Ba I": "BaI\u2082", "Ca Cl": "CaCl\u2082", "Ca SO4": "CaSO\u2084", "Ca I": "CaI\u2082", "Cu Cl": "CuCl\u2082", "Cu SO4": "CuSO\u2084", "Fe Cl": "FeCl\u2083", "Fe SO4": "Fe\u2082(SO\u2084)\u2083", "NH4 Cl": "NH\u2084Cl", "NH4 SO4": "(NH\u2084)\u2082SO\u2084", "NH4 I": "NH\u2084I", "Na Cl": "NaCl", "Na SO4": "Na\u2082SO\u2084", "Na CO3": "Na\u2082CO\u2083", "Na I": "NaI", "Zn Cl": "ZnCl\u2082", "Zn SO4": "ZnSO\u2084", "Zn I": "ZnI\u2082", "K Cl": "KCl", "K SO4": "K\u2082SO\u2084", "K CO3": "K\u2082CO\u2083", "K I": "KI", "K NO3": "KNO\u2083", "Na NO3": "NaNO\u2083", "Ag NO3": "AgNO\u2083", "Ba NO3": "Ba(NO\u2083)\u2082", "Ca NO3": "Ca(NO\u2083)\u2082", "Cu NO3": "Cu(NO\u2083)\u2082", "Fe NO3": "Fe(NO\u2083)\u2083", "NH4 NO3": "NH\u2084NO\u2083", "Zn NO3": "Zn(NO\u2083)\u2082" };
  Object.assign(SALT, {
    "Mg Cl": "MgCl\u2082",
    "Mg SO4": "MgSO\u2084",
    "Mg NO3": "Mg(NO\u2083)\u2082",
    "Al Cl": "AlCl\u2083",
    "Al SO4": "Al\u2082(SO\u2084)\u2083",
    "Al NO3": "Al(NO\u2083)\u2083",
    "Pb NO3": "Pb(NO\u2083)\u2082",
    "K S": "K\u2082S",
    "Na S": "Na\u2082S",
    "K SO3": "K\u2082SO\u2083",
    "Na SO3": "Na\u2082SO\u2083",
    "K HCO3": "KHCO\u2083",
    "Na HCO3": "NaHCO\u2083",
    "K SCN": "KSCN",
    "Na SCN": "NaSCN",
    "NH4 SCN": "NH\u2084SCN",
    "K PO4": "K\u2083PO\u2084",
    "Na PO4": "Na\u2083PO\u2084"
  });
  Object.assign(DIS, { "Ag\u2082CO\u2083": ["Ag", "Ag\u2082CO\u2083+2H\u207A \u2192 2Ag\u207A+H\u2082O+CO\u2082\u2191"], "CaSO\u2083": ["Ca", "CaSO\u2083+2H\u207A \u2192 Ca\xB2\u207A+H\u2082O+SO\u2082\u2191"], "BaSO\u2083": ["Ba", "BaSO\u2083+2H\u207A \u2192 Ba\xB2\u207A+H\u2082O+SO\u2082\u2191"], "Ca(OH)\u2082": ["Ca", "Ca(OH)\u2082+2H\u207A \u2192 Ca\xB2\u207A+2H\u2082O"], "Ca\u2083(PO\u2084)\u2082": ["Ca", "Ca\u2083(PO\u2084)\u2082+4H\u207A \u2192 3Ca\xB2\u207A+2H\u2082PO\u2084\u207B"], "Cu\u2082(OH)\u2082CO\u2083": ["Cu", "Cu\u2082(OH)\u2082CO\u2083+4H\u207A \u2192 2Cu\xB2\u207A+CO\u2082\u2191+3H\u2082O"], "FeS": ["Fe2", "FeS+2H\u207A \u2192 Fe\xB2\u207A+H\u2082S\u2191"], "FeCO\u2083": ["Fe2", "FeCO\u2083+2H\u207A \u2192 Fe\xB2\u207A+H\u2082O+CO\u2082\u2191"] });
  Object.assign(SALT, { "Na AlO2": "NaAlO\u2082", "K AlO2": "KAlO\u2082", "Na ZnO2": "Na\u2082ZnO\u2082", "K ZnO2": "K\u2082ZnO\u2082", "Na HPO4": "Na\u2082HPO\u2084", "K HPO4": "K\u2082HPO\u2084", "Fe2 SO4": "FeSO\u2084" });
  const isAnion = (k) => ["AlO2", "ZnO2", "HPO4", "SiO3", "Br", "CrO4", "Cr2O7", "HSO3", "ClO", "NO2i", "OH", "Cl", "SO4", "CO3", "I", "NO3", "S", "SO3", "HCO3", "SCN", "PO4"].includes(k);
  const text = (e) => [e.d && `\u4F24\u5BB3 ${e.d}`, e.s && `\u62A4\u76FE ${e.s}`, e.h && `\u6CBB\u7597 ${e.h}`, e.b && `\u707C\u70E7 ${e.b}`, e.p && `\u4E2D\u6BD2 ${e.p}`, e.r && `\u6301\u7EED\u56DE\u590D ${e.r} \u56DE\u5408`, e.q && "\u593A\u724C 1"].filter(Boolean).join("\uFF0C");
  Object.assign(C, {
    Br: ["Br\u207B", "\u6EB4\u79BB\u5B50", 15, "\u9634"],
    Cr2O7: ["Cr\u2082O\u2087\xB2\u207B", "\u91CD\u94EC\u9178\u6839", 25, "\u9634"],
    CrO4: ["CrO\u2084\xB2\u207B", "\u94EC\u9178\u6839", 52, "\u9634"],
    SiO3: ["SiO\u2083\xB2\u207B", "\u7845\u9178\u6839", 195, "\u9634"],
    Fem: ["Fe", "\u94C1", 18, "\u5355\u8D28"],
    Cum: ["Cu", "\u94DC", 22, "\u5355\u8D28"],
    Alm: ["Al", "\u94DD", 200, "\u5355\u8D28"],
    Mgm: ["Mg", "\u9541", 150, "\u5355\u8D28"],
    Cm: ["C", "\u78B3", 0, "\u5355\u8D28"],
    Sm: ["S", "\u786B", 55, "\u5355\u8D28"],
    H2g: ["H\u2082", "\u6C22\u6C14", 200, "\u6C14\u4F53"],
    O2g: ["O\u2082", "\u6C27\u6C14", 190, "\u6C14\u4F53"],
    Cl2g: ["Cl\u2082", "\u6C2F\u6C14", 80, "\u6C14\u4F53"],
    SO2g: ["SO\u2082", "\u4E8C\u6C27\u5316\u786B", 60, "\u6C14\u4F53"],
    NH3g: ["NH\u2083", "\u6C28\u6C14", 230, "\u6C14\u4F53"],
    N2g: ["N\u2082", "\u6C2E\u6C14", 215, "\u6C14\u4F53"],
    NO2g: ["NO\u2082", "\u4E8C\u6C27\u5316\u6C2E", 20, "\u6C14\u4F53"],
    CuO: ["CuO", "\u6C27\u5316\u94DC", 210, "\u5316\u5408\u7269"],
    Fe2O3: ["Fe\u2082O\u2083", "\u6C27\u5316\u94C1", 8, "\u5316\u5408\u7269"],
    Al2O3: ["Al\u2082O\u2083", "\u6C27\u5316\u94DD", 220, "\u5316\u5408\u7269"],
    SiO2: ["SiO\u2082", "\u4E8C\u6C27\u5316\u7845", 180, "\u5316\u5408\u7269"],
    Na2O2: ["Na\u2082O\u2082", "\u8FC7\u6C27\u5316\u94A0", 50, "\u5316\u5408\u7269"],
    CaCO3s: ["CaCO\u2083", "\u77F3\u7070\u77F3", 35, "\u5316\u5408\u7269"],
    H2O2: ["H\u2082O\u2082", "\u53CC\u6C27\u6C34", 325, "\u5316\u5408\u7269"],
    NH3w: ["NH\u2083\xB7H\u2082O", "\u6C28\u6C34", 240, "\u5316\u5408\u7269"],
    Na2SiO3: ["Na\u2082SiO\u2083", "\u7845\u9178\u94A0", 195, "\u5316\u5408\u7269"],
    dHNO3: ["\u7A00HNO\u2083", "\u7A00\u785D\u9178", 45, "\u5316\u5408\u7269"],
    cHNO3: ["\u6D53HNO\u2083", "\u6D53\u785D\u9178", 30, "\u5316\u5408\u7269"],
    cH2SO4: ["\u6D53H\u2082SO\u2084", "\u6D53\u786B\u9178", 40, "\u5316\u5408\u7269"],
    HT: ["\u0394", "\u52A0\u70ED", 20, "\u6761\u4EF6"],
    IG: ["\u71C3", "\u70B9\u71C3", 10, "\u6761\u4EF6"],
    HI: ["\u21C8", "\u9AD8\u6E29", 0, "\u6761\u4EF6"],
    CAT: ["cat", "\u50AC\u5316\u5242", 280, "\u6761\u4EF6"],
    LT: ["h\u03BD", "\u5149\u7167", 55, "\u6761\u4EF6"],
    EL: ["\u26A1", "\u901A\u7535", 215, "\u6761\u4EF6"],
    ICE: ["\u2744", "\u51B0\u6D74", 195, "\u6761\u4EF6"]
  });
  C.EV = ["\u2668", "\u84B8\u53D1", 15, "\u64CD\u4F5C"];
  RARE.push("HI", "EL", "cHNO3", "cH2SO4", "Na2O2");
  const CARD = {
    Fem: "*Fe",
    Cum: "*Cu",
    Alm: "*Al",
    Mgm: "*Mg",
    Cm: "*C",
    Sm: "*S",
    Na: "*Na",
    Zn: "*Zn",
    H2g: "^H\u2082",
    O2g: "^O\u2082",
    Cl2g: "^Cl\u2082",
    CO2: "^CO\u2082",
    SO2g: "^SO\u2082",
    NH3g: "^NH\u2083",
    N2g: "^N\u2082",
    NO2g: "^NO\u2082",
    CuO: "*CuO",
    Fe2O3: "*Fe\u2082O\u2083",
    Al2O3: "*Al\u2082O\u2083",
    SiO2: "*SiO\u2082",
    Na2O2: "*Na\u2082O\u2082",
    CaCO3s: "*CaCO\u2083",
    H2O2: "H2O2",
    NH3w: "NH3w",
    Na2SiO3: "Na Na SiO3",
    dHNO3: "H NO3",
    cHNO3: "cHNO3",
    cH2SO4: "cH2SO4"
  };
  Object.entries(COMP).forEach(([k, v]) => CARD[k] = v.join(" "));
  const CONDS = ["HT", "IG", "HI", "CAT", "LT", "EL", "ICE"];
  const RX = [];
  const R = (n, c, g, eq, e, fx, see, x) => RX.push({ n: n.split(" ").filter(Boolean), c, g: g.split(" ").filter(Boolean), eq, e, fx, see, x });
  R("*Na", "", "Na OH ^H\u2082", "2Na+2H\u2082O \u2192 2Na\u207A+2OH\u207B+H\u2082\u2191", { d: 6 }, "boom", "\u94A0\u6D6E\u5728\u6C34\u9762\u7194\u6210\u5C0F\u7403\uFF0C\u5636\u5636\u6E38\u52A8");
  R("*Na\u2082O\u2082 ^CO\u2082", "", "Na CO3 ^O\u2082", "2Na\u2082O\u2082+2CO\u2082 \u2192 4Na\u207A+2CO\u2083\xB2\u207B+O\u2082", { d: 6, h: 6 }, "flash", "\u6DE1\u9EC4\u8272\u56FA\u4F53\u53D8\u767D\uFF0C\u653E\u51FA\u6C27\u6C14");
  R("*Na\u2082O\u2082", "", "Na OH ^O\u2082", "2Na\u2082O\u2082+2H\u2082O \u2192 4Na\u207A+4OH\u207B+O\u2082\u2191", { d: 5, h: 5 }, "bubble", "\u5267\u70C8\u653E\u70ED\uFF0C\u6C14\u6CE1\u6D8C\u51FA");
  R("^Cl\u2082 OH", "", "Cl ClO", "Cl\u2082+2OH\u207B \u2192 Cl\u207B+ClO\u207B+H\u2082O", { s: 7 }, "water", "\u9EC4\u7EFF\u8272\u892A\u53BB");
  R("^Cl\u2082 I", "", "Cl I2", "Cl\u2082+2I\u207B \u2192 2Cl\u207B+I\u2082", { d: 8, p: 2 }, "fire", "\u6EB6\u6DB2\u53D8\u68D5\u9EC4");
  R("^Cl\u2082 Fe2", "", "Cl Fe", "2Fe\xB2\u207A+Cl\u2082 \u2192 2Fe\xB3\u207A+2Cl\u207B", { d: 8 }, "flash", "\u6D45\u7EFF\u53D8\u68D5\u9EC4");
  R("^Cl\u2082 Br", "", "Cl Br2", "Cl\u2082+2Br\u207B \u2192 2Cl\u207B+Br\u2082", { d: 7, b: 1 }, "fire", "\u6EB6\u6DB2\u53D8\u6A59\u8272");
  R("^Cl\u2082 *Fe", "HT", "Fe Cl", "2Fe+3Cl\u2082 \u2014\u0394\u2192 2Fe\xB3\u207A+6Cl\u207B", { d: 13 }, "fire", "\u68D5\u8910\u8272\u6D53\u70DF");
  R("^Cl\u2082 *Cu", "IG", "Cu Cl", "Cu+Cl\u2082 \u2014\u0394\u2192 Cu\xB2\u207A+2Cl\u207B", { d: 11 }, "fire", "\u68D5\u9EC4\u8272\u7684\u70DF");
  R("^H\u2082 ^Cl\u2082", "IG", "H Cl", "H\u2082+Cl\u2082 \u2014\u0394\u2192 2H\u207A+2Cl\u207B", { d: 10 }, "boom", "\u82CD\u767D\u8272\u706B\u7130");
  R("^H\u2082 ^Cl\u2082", "LT", "H Cl", "H\u2082+Cl\u2082 \u2014h\u03BD\u2192 2H\u207A+2Cl\u207B", { d: 14 }, "boom", "\u5F3A\u5149\u7167\u5C04\uFF0C\u731B\u70C8\u7206\u70B8");
  R("^Cl\u2082", "LT", "H Cl ^O\u2082", "2Cl\u2082+2H\u2082O \u2014h\u03BD\u2192 4H\u207A+4Cl\u207B+O\u2082\u2191", { d: 5 }, "flash", "\u6C2F\u6C34\u89C1\u5149\u653E\u51FA\u6C27\u6C14");
  R("*AgCl", "LT", "*Ag ^Cl\u2082", "2AgCl \u2014h\u03BD\u2192 2Ag+Cl\u2082\u2191", { d: 6 }, "flash", "\u767D\u8272\u6C89\u6DC0\u89C1\u5149\u53D8\u7070\u9ED1");
  R("*Fe Fe", "", "Fe2 Fe2 Fe2", "Fe+2Fe\xB3\u207A \u2192 3Fe\xB2\u207A", { s: 8 }, "water", "\u68D5\u9EC4\u8272\u53D8\u6D45\u7EFF");
  R("*Cu Fe Fe", "", "Cu Fe2 Fe2", "Cu+2Fe\xB3\u207A \u2192 Cu\xB2\u207A+2Fe\xB2\u207A", { d: 7 }, "water", "\u94DC\u6EB6\u89E3\uFF0C\u6EB6\u6DB2\u53D8\u84DD\u7EFF");
  R("*Fe Cu", "", "Fe2 *Cu", "Fe+Cu\xB2\u207A \u2192 Fe\xB2\u207A+Cu", { d: 6, s: 5 }, "flash", "\u94C1\u8868\u9762\u6790\u51FA\u7EA2\u8272\u7684\u94DC");
  R("*Fe H H", "", "Fe2 ^H\u2082", "Fe+2H\u207A \u2192 Fe\xB2\u207A+H\u2082\u2191", { d: 7 }, "bubble", "\u94C1\u5C51\u5192\u6CE1\uFF0C\u6EB6\u6DB2\u6D45\u7EFF");
  R("*Cu Ag Ag", "", "Cu *Ag *Ag", "Cu+2Ag\u207A \u2192 Cu\xB2\u207A+2Ag", { d: 11 }, "crystal", "\u94F6\u767D\u8272\u6676\u4F53\u957F\u6210\u201C\u94F6\u6811\u201D");
  R("*Fe ^O\u2082", "IG", "*Fe\u2083O\u2084", "3Fe+2O\u2082 \u2014\u0394\u2192 Fe\u2083O\u2084", { d: 11 }, "fire", "\u706B\u661F\u56DB\u5C04");
  R("*Cu ^O\u2082", "HT", "*CuO", "2Cu+O\u2082 \u2014\u0394\u2192 2CuO", { s: 6 }, "fire", "\u7EA2\u8272\u53D8\u9ED1\u8272");
  R("*CuO ^H\u2082", "HT", "*Cu", "CuO+H\u2082 \u2014\u0394\u2192 Cu+H\u2082O", { d: 7, s: 4 }, "fire", "\u9ED1\u8272\u53D8\u7EA2\u8272");
  R("*CuO H H", "", "Cu", "CuO+2H\u207A \u2192 Cu\xB2\u207A+H\u2082O", { h: 6 }, "water", "\u9ED1\u8272\u56FA\u4F53\u6EB6\u89E3\uFF0C\u6EB6\u6DB2\u53D8\u84DD");
  R("*Fe\u2082O\u2083 H H H H H H", "", "Fe Fe", "Fe\u2082O\u2083+6H\u207A \u2192 2Fe\xB3\u207A+3H\u2082O", { d: 8 }, "water", "\u7EA2\u68D5\u8272\u56FA\u4F53\u6EB6\u89E3");
  R("^SO\u2082 OH OH", "", "SO3", "SO\u2082+2OH\u207B \u2192 SO\u2083\xB2\u207B+H\u2082O", { s: 10 }, "water", "\u6C14\u4F53\u88AB\u5B8C\u5168\u5438\u6536", 0);
  R("^SO\u2082 OH", "", "HSO3", "SO\u2082+OH\u207B \u2192 HSO\u2083\u207B", { s: 6, h: 4 }, "water", "SO\u2082 \u8FC7\u91CF\uFF0C\u751F\u6210\u9178\u5F0F\u76D0");
  R("*S ^O\u2082", "IG", "^SO\u2082", "S+O\u2082 \u2014\u0394\u2192 SO\u2082", { d: 6, p: 2 }, "fire", "\u84DD\u7D2B\u8272\u706B\u7130");
  R("^SO\u2082 ^O\u2082", "CAT", "H H SO4", "2SO\u2082+O\u2082+2H\u2082O \u2014cat\u2192 4H\u207A+2SO\u2084\xB2\u207B", { d: 10 }, "gas", "\u63A5\u89E6\u6CD5\u5236\u786B\u9178");
  R("^SO\u2082 ^H\u2082S", "", "*S", "SO\u2082+2H\u2082S \u2192 3S\u2193+2H\u2082O", { d: 9 }, "crystal", "\u74F6\u58C1\u51FA\u73B0\u6DE1\u9EC4\u8272\u56FA\u4F53");
  R("^SO\u2082 ^Cl\u2082", "", "H H H H SO4 Cl Cl", "SO\u2082+Cl\u2082+2H\u2082O \u2192 4H\u207A+SO\u2084\xB2\u207B+2Cl\u207B", { h: 6, s: 4 }, "water", "\u6F02\u767D\u6027\u4E00\u8D77\u6D88\u5931\u4E86");
  R("*Cu cH2SO4", "HT", "Cu SO4 ^SO\u2082", "Cu+2H\u2082SO\u2084 \u2014\u0394\u2192 Cu\xB2\u207A+SO\u2084\xB2\u207B+SO\u2082\u2191+2H\u2082O", { d: 12, p: 2 }, "gas", "\u523A\u6FC0\u6027\u6C14\u4F53\u5192\u51FA");
  R("*C cH2SO4", "HT", "^CO\u2082 ^SO\u2082", "C+2H\u2082SO\u2084 \u2014\u0394\u2192 CO\u2082\u2191+2SO\u2082\u2191+2H\u2082O", { d: 12, p: 2 }, "gas", "\u9ED1\u8272\u56FA\u4F53\u6D88\u5931\uFF0C\u4E24\u79CD\u6C14\u4F53");
  R("*Fe cH2SO4", "HT", "Fe SO4 ^SO\u2082", "2Fe+6H\u2082SO\u2084 \u2014\u0394\u2192 2Fe\xB3\u207A+3SO\u2084\xB2\u207B+3SO\u2082\u2191+6H\u2082O", { d: 12, p: 2 }, "gas", "\u52A0\u70ED\u540E\u949D\u5316\u819C\u88AB\u7834\u574F");
  R("*Fe cH2SO4", "", "*\u949D\u5316Fe cH2SO4", "", { s: 12 }, "crystal", "\u51B7\u7684\u6D53\u786B\u9178\u4F7F\u94C1\u949D\u5316\uFF0C\u8868\u9762\u751F\u6210\u81F4\u5BC6\u6C27\u5316\u819C");
  R("*Al cH2SO4", "", "*\u949D\u5316Al cH2SO4", "", { s: 12 }, "crystal", "\u51B7\u7684\u6D53\u786B\u9178\u4F7F\u94DD\u949D\u5316");
  R("*Cu cHNO3", "", "Cu NO3 NO3 ^NO\u2082 ^NO\u2082", "Cu+4HNO\u2083 \u2192 Cu\xB2\u207A+2NO\u2083\u207B+2NO\u2082\u2191+2H\u2082O", { d: 12 }, "gas", "\u7EA2\u68D5\u8272\u6C14\u4F53\u51B2\u51FA");
  R("*Cu H H NO3", "", "Cu ^NO", "3Cu+8H\u207A+2NO\u2083\u207B \u2192 3Cu\xB2\u207A+2NO\u2191+4H\u2082O", { d: 9 }, "bubble", "\u65E0\u8272\u6C14\u6CE1\uFF0C\u9047\u7A7A\u6C14\u53D8\u7EA2\u68D5");
  R("*Fe H H NO3", "", "Fe ^NO", "Fe+4H\u207A+NO\u2083\u207B \u2192 Fe\xB3\u207A+NO\u2191+2H\u2082O", { d: 9 }, "bubble", "\u7A00\u785D\u9178\u8DB3\u91CF\uFF0C\u94C1\u53D8\u6210 +3 \u4EF7", 0);
  R("*Fe H H NO3", "", "Fe2 ^NO", "3Fe+8H\u207A+2NO\u2083\u207B \u2192 3Fe\xB2\u207A+2NO\u2191+4H\u2082O", { d: 8, s: 4 }, "bubble", "\u94C1\u8FC7\u91CF\uFF0C\u53EA\u80FD\u5230 +2 \u4EF7", 1);
  R("*Fe cHNO3", "HT", "Fe NO3 NO3 NO3 ^NO\u2082 ^NO\u2082 ^NO\u2082", "Fe+6HNO\u2083 \u2014\u0394\u2192 Fe\xB3\u207A+3NO\u2083\u207B+3NO\u2082\u2191+3H\u2082O", { d: 13 }, "gas", "\u52A0\u70ED\u540E\u949D\u5316\u819C\u88AB\u7834\u574F");
  R("*Fe cHNO3", "", "*\u949D\u5316Fe cHNO3", "", { s: 12 }, "crystal", "\u51B7\u7684\u6D53\u785D\u9178\u4F7F\u94C1\u949D\u5316");
  R("*Al cHNO3", "", "*\u949D\u5316Al cHNO3", "", { s: 12 }, "crystal", "\u51B7\u7684\u6D53\u785D\u9178\u4F7F\u94DD\u949D\u5316");
  R("*C cHNO3", "HT", "^CO\u2082 ^NO\u2082", "C+4HNO\u2083 \u2014\u0394\u2192 CO\u2082\u2191+4NO\u2082\u2191+2H\u2082O", { d: 12, p: 2 }, "gas", "\u7EA2\u68D5\u8272\u6C14\u4F53");
  R("^N\u2082 ^H\u2082", "CAT", "^NH\u2083", "N\u2082+3H\u2082 \u21CC 2NH\u2083", { s: 8, d: 4 }, "gas", "\u9AD8\u6E29\u9AD8\u538B\u50AC\u5316\uFF0C\u53EF\u9006\u53CD\u5E94\u53EA\u6709\u90E8\u5206\u8F6C\u5316");
  R("^NH\u2083 ^O\u2082", "CAT", "^NO", "4NH\u2083+5O\u2082 \u2014cat\u2192 4NO+6H\u2082O", { d: 8 }, "fire", "\u94C2\u4E1D\u4FDD\u6301\u7EA2\u70ED");
  R("^NO ^O\u2082", "", "^NO\u2082", "2NO+O\u2082 \u2192 2NO\u2082", { d: 5, p: 1 }, "gas", "\u65E0\u8272\u6C14\u4F53\u7ACB\u523B\u53D8\u7EA2\u68D5");
  R("^NO\u2082 OH OH", "", "NO3 NO2i", "2NO\u2082+2OH\u207B \u2192 NO\u2083\u207B+NO\u2082\u207B+H\u2082O", { s: 8 }, "water", "\u7EA2\u68D5\u8272\u88AB\u5438\u6536");
  R("^NH\u2083 H", "", "NH4", "NH\u2083+H\u207A \u2192 NH\u2084\u207A", { s: 5 }, "water", "\u6C14\u4F53\u88AB\u9178\u5438\u6536");
  R("^NH\u2083 ^HCl", "", "NH4 Cl", "NH\u2083+HCl \u2192 NH\u2084\u207A+Cl\u207B", { d: 6 }, "gas", "\u767D\u70DF");
  R("NH4 OH", "HT", "^NH\u2083", "NH\u2084\u207A+OH\u207B \u2014\u0394\u2192 NH\u2083\u2191+H\u2082O", { d: 6, p: 2 }, "gas", "\u523A\u6FC0\u6027\u6C14\u5473\uFF0C\u6E7F\u7EA2\u77F3\u854A\u8BD5\u7EB8\u53D8\u84DD");
  R("*Al H H H", "", "Al ^H\u2082", "2Al+6H\u207A \u2192 2Al\xB3\u207A+3H\u2082\u2191", { d: 8 }, "bubble", "\u94DD\u7247\u5FEB\u901F\u5192\u6CE1");
  R("*Al OH", "", "AlO2 ^H\u2082", "2Al+2OH\u207B+2H\u2082O \u2192 2AlO\u2082\u207B+3H\u2082\u2191", { d: 9 }, "bubble", "\u94DD\u4E5F\u80FD\u6EB6\u4E8E\u5F3A\u78B1");
  R("*Al *Fe\u2082O\u2083", "HI", "*Al\u2082O\u2083 *Fe", "2Al+Fe\u2082O\u2083 \u2014\u0394\u2192 Al\u2082O\u2083+2Fe", { d: 20, b: 2 }, "thermite", "\u94DD\u70ED\u53CD\u5E94\uFF01\u767D\u70BD\u7684\u94C1\u6C34\u6D41\u4E0B");
  R("*Al *CuO", "HI", "*Al\u2082O\u2083 *Cu", "2Al+3CuO \u2014\u0394\u2192 Al\u2082O\u2083+3Cu", { d: 18, b: 2 }, "thermite", "\u94DD\u70ED\u53CD\u5E94");
  R("*Al\u2082O\u2083 OH OH", "", "AlO2 AlO2", "Al\u2082O\u2083+2OH\u207B \u2192 2AlO\u2082\u207B+H\u2082O", { h: 6 }, "water", "\u4E24\u6027\u6C27\u5316\u7269\u6EB6\u4E8E\u78B1");
  R("*Al\u2082O\u2083 H H H H H H", "", "Al Al", "Al\u2082O\u2083+6H\u207A \u2192 2Al\xB3\u207A+3H\u2082O", { h: 6 }, "water", "\u4E24\u6027\u6C27\u5316\u7269\u6EB6\u4E8E\u9178");
  R("*Mg H H", "", "Mg ^H\u2082", "Mg+2H\u207A \u2192 Mg\xB2\u207A+H\u2082\u2191", { d: 9 }, "bubble", "\u9541\u6761\u5267\u70C8\u5192\u6CE1");
  R("*Mg ^O\u2082", "IG", "*MgO", "2Mg+O\u2082 \u2014\u0394\u2192 2MgO", { d: 12, b: 1 }, "flash", "\u8000\u773C\u767D\u5149");
  R("*Mg ^CO\u2082", "IG", "*MgO *C", "2Mg+CO\u2082 \u2014\u0394\u2192 2MgO+C", { d: 13 }, "thermite", "\u9541\u5728\u4E8C\u6C27\u5316\u78B3\u91CC\u7EE7\u7EED\u71C3\u70E7\uFF01");
  R("*Mg *SiO\u2082", "HI", "*MgO *Si", "2Mg+SiO\u2082 \u2014\u0394\u2192 2MgO+Si", { d: 10, s: 6 }, "thermite", "\u7F6E\u6362\u51FA\u7070\u9ED1\u8272\u7684\u7845");
  R("*C ^O\u2082", "IG", "^CO\u2082", "C+O\u2082 \u2014\u0394\u2192 CO\u2082", { d: 7, b: 2 }, "fire", "\u6728\u70AD\u53D1\u7EA2\u5149");
  R("*C ^CO\u2082", "HI", "^CO ^CO", "C+CO\u2082 \u2014\u0394\u2192 2CO", { d: 6, p: 2 }, "fire", "\u5438\u70ED\u53CD\u5E94");
  R("*CuO *C", "HI", "*Cu ^CO\u2082", "2CuO+C \u2014\u0394\u2192 2Cu+CO\u2082\u2191", { d: 9 }, "fire", "\u9ED1\u8272\u7C89\u672B\u91CC\u95EA\u51FA\u7EA2\u94DC");
  R("*Fe\u2082O\u2083 ^CO", "HI", "*Fe ^CO\u2082", "Fe\u2082O\u2083+3CO \u2014\u0394\u2192 2Fe+3CO\u2082", { d: 11 }, "fire", "\u9AD8\u7089\u70BC\u94C1");
  R("*SiO\u2082 OH OH", "", "SiO3", "SiO\u2082+2OH\u207B \u2192 SiO\u2083\xB2\u207B+H\u2082O", { s: 8 }, "water", "\u73BB\u7483\u88AB\u5F3A\u78B1\u8150\u8680");
  R("*SiO\u2082 *C", "HI", "*Si ^CO", "SiO\u2082+2C \u2014\u0394\u2192 Si+2CO\u2191", { d: 10 }, "thermite", "\u5236\u5F97\u7C97\u7845");
  R("SiO3 ^CO\u2082", "", "*H\u2082SiO\u2083 CO3", "SiO\u2083\xB2\u207B+CO\u2082+H\u2082O \u2192 H\u2082SiO\u2083\u2193+CO\u2083\xB2\u207B", { s: 9 }, "crystal", "\u767D\u8272\u80F6\u72B6\u6C89\u6DC0\uFF1A\u78B3\u9178\u9178\u6027\u5F3A\u4E8E\u7845\u9178");
  R("SiO3 H H", "", "*H\u2082SiO\u2083", "SiO\u2083\xB2\u207B+2H\u207A \u2192 H\u2082SiO\u2083\u2193", { s: 9 }, "crystal", "\u767D\u8272\u80F6\u72B6\u6C89\u6DC0");
  R("^H\u2082 ^O\u2082", "IG", "", "2H\u2082+O\u2082 \u2014\u0394\u2192 2H\u2082O", { d: 12 }, "boom", "\u7206\u9E23\uFF01");
  R("^CO ^O\u2082", "IG", "^CO\u2082", "2CO+O\u2082 \u2014\u0394\u2192 2CO\u2082", { d: 10 }, "fire", "\u84DD\u8272\u706B\u7130");
  R("H2O2", "CAT", "^O\u2082", "2H\u2082O\u2082 \u2014cat\u2192 2H\u2082O+O\u2082\u2191", { h: 6 }, "bubble", "\u6CE1\u6CAB\u55B7\u6D8C");
  R("H2O2 Fe2 H H", "", "Fe", "2Fe\xB2\u207A+H\u2082O\u2082+2H\u207A \u2192 2Fe\xB3\u207A+2H\u2082O", { d: 9 }, "flash", "\u6D45\u7EFF\u53D8\u68D5\u9EC4");
  R("*CaCO\u2083", "HI", "*CaO ^CO\u2082", "CaCO\u2083 \u2014\u0394\u2192 CaO+CO\u2082\u2191", { s: 8 }, "fire", "\u7145\u70E7\u77F3\u7070\u77F3");
  R("*CaO", "", "Ca OH OH", "CaO+H\u2082O \u2192 Ca\xB2\u207A+2OH\u207B", { d: 6, h: 3 }, "boom", "\u751F\u77F3\u7070\u9047\u6C34\u653E\u51FA\u5927\u91CF\u70ED");
  R("*CaCO\u2083 H H", "", "Ca ^CO\u2082", "CaCO\u2083+2H\u207A \u2192 Ca\xB2\u207A+H\u2082O+CO\u2082\u2191", { d: 6 }, "bubble", "\u6C89\u6DC0\u6EB6\u89E3\u5192\u6CE1");
  R("*Zn Cu", "", "Zn *Cu", "Zn+Cu\xB2\u207A \u2192 Zn\xB2\u207A+Cu", { d: 7, s: 6 }, "flash", "\u950C\u8868\u9762\u6790\u51FA\u94DC");
  R("*Zn *Cu H H", "", "Zn *Cu ^H\u2082", "Zn+2H\u207A \u2192 Zn\xB2\u207A+H\u2082\u2191", { d: 12 }, "elec", "\u6784\u6210\u539F\u7535\u6C60\uFF1A\u94DC\u6781\u5192\u6CE1\uFF0C\u53CD\u5E94\u660E\u663E\u52A0\u5FEB");
  R("*Zn H H", "", "Zn ^H\u2082", "Zn+2H\u207A \u2192 Zn\xB2\u207A+H\u2082\u2191", { d: 8 }, "bubble", "\u950C\u7C92\u5192\u6CE1");
  R("*Zn Ag Ag", "", "Zn *Ag *Ag", "Zn+2Ag\u207A \u2192 Zn\xB2\u207A+2Ag", { d: 10 }, "crystal", "\u6790\u51FA\u94F6");
  R("Cu Cl Cl", "EL", "*Cu ^Cl\u2082", "Cu\xB2\u207A+2Cl\u207B \u2014\u0394\u2192 Cu+Cl\u2082\u2191", { d: 11 }, "elec", "\u9634\u6781\u6790\u94DC\uFF0C\u9633\u6781\u653E\u6C2F\u6C14");
  R("Na Cl Cl", "EL", "Na OH OH ^H\u2082 ^Cl\u2082", "2Cl\u207B+2H\u2082O \u2014\u0394\u2192 2OH\u207B+H\u2082\u2191+Cl\u2082\u2191", { d: 10, s: 4 }, "elec", "\u4E24\u6781\u90FD\u5192\u6CE1\uFF1B\u6CA1\u6709\u9694\u819C\u65F6 Cl\u2082 \u4F1A\u88AB NaOH \u5438\u6536");
  R("Cu Cu SO4", "EL", "*Cu *Cu ^O\u2082 H H H H SO4", "2Cu\xB2\u207A+2H\u2082O \u2014\u0394\u2192 2Cu+O\u2082\u2191+4H\u207A", { d: 9 }, "elec", "\u9634\u6781\u6790\u94DC\uFF0C\u9633\u6781\u653E\u6C27");
  R("Ag Ag Ag Ag", "EL", "*Ag *Ag *Ag *Ag ^O\u2082 H H H H", "4Ag\u207A+2H\u2082O \u2014\u0394\u2192 4Ag+O\u2082\u2191+4H\u207A", { d: 14 }, "elec", "\u7535\u89E3\u6790\u94F6");
  R("*Al\u2082O\u2083", "EL", "*Al *Al ^O\u2082", "2Al\u2082O\u2083 \u2014\u0394\u2192 4Al+3O\u2082\u2191", { d: 8, s: 8 }, "elec", "\u7194\u878D\u7535\u89E3\u51B6\u70BC\u94DD");
  R("^CO\u2082 *Ca(OH)\u2082", "", "Ca HCO3 HCO3", "Ca(OH)\u2082+2CO\u2082 \u2192 Ca\xB2\u207A+2HCO\u2083\u207B", { h: 8 }, "bubble", "CO\u2082 \u8FC7\u91CF\uFF0C\u77F3\u7070\u6C34\u4E0D\u6D51\u6D4A", 1);
  R("^CO\u2082 *Ca(OH)\u2082", "", "*CaCO\u2083", "Ca(OH)\u2082+CO\u2082 \u2192 CaCO\u2083\u2193+H\u2082O", { s: 10 }, "crystal", "\u77F3\u7070\u6C34\u53D8\u6D51\u6D4A", 0);
  R("^CO\u2082 OH", "", "HCO3", "CO\u2082+OH\u207B \u2192 HCO\u2083\u207B", { h: 5, s: 3 }, "bubble", "CO\u2082 \u8FC7\u91CF\uFF0C\u751F\u6210\u78B3\u9178\u6C22\u76D0", 1);
  R("^CO\u2082 OH OH", "", "CO3", "CO\u2082+2OH\u207B \u2192 CO\u2083\xB2\u207B+H\u2082O", { s: 7, r: 1 }, "bubble", "\u78B1\u8FC7\u91CF\uFF0C\u751F\u6210\u78B3\u9178\u76D0");
  R("^CO\u2082 OH", "", "HCO3", "CO\u2082+OH\u207B \u2192 HCO\u2083\u207B", { s: 5 }, "bubble", "\u78B1\u4E0D\u8DB3\uFF0C\u53EA\u80FD\u751F\u6210\u78B3\u9178\u6C22\u76D0");
  R("^CO\u2082 AlO2", "", "*Al(OH)\u2083 HCO3", "AlO\u2082\u207B+CO\u2082+2H\u2082O \u2192 Al(OH)\u2083\u2193+HCO\u2083\u207B", { s: 8 }, "crystal", "\u767D\u8272\u6C89\u6DC0\uFF0C\u901A\u8FC7\u91CF CO\u2082 \u4E5F\u4E0D\u6EB6\u89E3");
  R("^CO\u2082 *CaCO\u2083", "", "Ca HCO3 HCO3", "CaCO\u2083+CO\u2082+H\u2082O \u2192 Ca\xB2\u207A+2HCO\u2083\u207B", { h: 8 }, "bubble", "\u6D51\u6D4A\u53D8\u6F84\u6E05");
  R("^CO\u2082 CO3", "", "HCO3 HCO3", "CO\u2083\xB2\u207B+CO\u2082+H\u2082O \u2192 2HCO\u2083\u207B", { h: 5 }, "bubble", "\u78B3\u9178\u76D0\u8F6C\u4E3A\u78B3\u9178\u6C22\u76D0");
  R("NH3w Al", "", "*Al(OH)\u2083 NH4 NH4 NH4", "Al\xB3\u207A+3NH\u2083\xB7H\u2082O \u2192 Al(OH)\u2083\u2193+3NH\u2084\u207A", { s: 9 }, "crystal", "\u6C28\u6C34\u518D\u591A\uFF0CAl(OH)\u2083 \u4E5F\u4E0D\u6EB6\u89E3");
  R("NH3w Cu", "", "CuNH3 NH4", "Cu\xB2\u207A+4NH\u2083\xB7H\u2082O \u2192 [Cu(NH\u2083)\u2084]\xB2\u207A+4H\u2082O", { d: 10 }, "water", "\u8FC7\u91CF\u6C28\u6C34\uFF1A\u6C89\u6DC0\u6EB6\u89E3\u6210\u6DF1\u84DD\u8272", 1);
  R("NH3w Cu", "", "*Cu(OH)\u2082 NH4 NH4", "Cu\xB2\u207A+2NH\u2083\xB7H\u2082O \u2192 Cu(OH)\u2082\u2193+2NH\u2084\u207A", { s: 6, d: 3 }, "crystal", "\u84DD\u8272\u6C89\u6DC0", 0);
  R("NH3w Ag", "", "AgNH3", "Ag\u207A+2NH\u2083\xB7H\u2082O \u2192 [Ag(NH\u2083)\u2082]\u207A+2H\u2082O", { d: 7, s: 5 }, "water", "\u94F6\u6C28\u6EB6\u6DB2", 1);
  R("NH3w H", "", "NH4", "NH\u2083\xB7H\u2082O+H\u207A \u2192 NH\u2084\u207A+H\u2082O", { h: 6 }, "water", "\u5F31\u78B1\u4E2D\u548C\u5F3A\u9178", 0);
  R("Al OH OH OH OH", "", "AlO2", "Al\xB3\u207A+4OH\u207B \u2192 AlO\u2082\u207B+2H\u2082O", { d: 10 }, "water", "\u78B1\u8FC7\u91CF\uFF1A\u6C89\u6DC0\u751F\u6210\u540E\u53C8\u6EB6\u89E3");
  R("AlO2 H H H H", "", "Al", "AlO\u2082\u207B+4H\u207A \u2192 Al\xB3\u207A+2H\u2082O", { d: 9 }, "water", "\u9178\u8FC7\u91CF\uFF1A\u6C89\u6DC0\u751F\u6210\u540E\u53C8\u6EB6\u89E3");
  R("AlO2 H", "", "*Al(OH)\u2083", "AlO\u2082\u207B+H\u207A+H\u2082O \u2192 Al(OH)\u2083\u2193", { s: 8 }, "crystal", "\u767D\u8272\u80F6\u72B6\u6C89\u6DC0", 0);
  R("Al OH", "", "AlO2", "Al\xB3\u207A+4OH\u207B \u2192 AlO\u2082\u207B+2H\u2082O", { d: 10 }, "water", "\u78B1\u8FC7\u91CF\uFF1A\u6C89\u6DC0\u751F\u6210\u540E\u53C8\u6EB6\u89E3", 1);
  R("AlO2 H", "", "Al", "AlO\u2082\u207B+4H\u207A \u2192 Al\xB3\u207A+2H\u2082O", { d: 9 }, "water", "\u9178\u8FC7\u91CF\uFF1A\u6C89\u6DC0\u751F\u6210\u540E\u53C8\u6EB6\u89E3", 1);
  R("*\u949D\u5316Fe cHNO3", "HT", "Fe NO3 NO3 NO3 ^NO\u2082 ^NO\u2082 ^NO\u2082", "Fe+6HNO\u2083 \u2014\u0394\u2192 Fe\xB3\u207A+3NO\u2083\u207B+3NO\u2082\u2191+3H\u2082O", { d: 13 }, "gas", "\u52A0\u70ED\u540E\u949D\u5316\u819C\u88AB\u7834\u574F");
  R("*\u949D\u5316Fe cH2SO4", "HT", "Fe SO4 ^SO\u2082", "2Fe+6H\u2082SO\u2084 \u2014\u0394\u2192 2Fe\xB3\u207A+3SO\u2084\xB2\u207B+3SO\u2082\u2191+6H\u2082O", { d: 12, p: 2 }, "gas", "\u52A0\u70ED\u540E\u949D\u5316\u819C\u88AB\u7834\u574F");
  R("Cr2O7 OH OH", "", "CrO4 CrO4", "Cr\u2082O\u2087\xB2\u207B+2OH\u207B \u21CC 2CrO\u2084\xB2\u207B+H\u2082O", { s: 8 }, "water", "\u5E73\u8861\u53F3\u79FB\uFF1A\u6A59\u8272\u53D8\u9EC4\u8272");
  R("CrO4 CrO4 H H", "", "Cr2O7", "2CrO\u2084\xB2\u207B+2H\u207A \u21CC Cr\u2082O\u2087\xB2\u207B+H\u2082O", { d: 8 }, "fire", "\u5E73\u8861\u5DE6\u79FB\uFF1A\u9EC4\u8272\u53D8\u6A59\u8272");
  R("Ba CrO4", "", "*BaCrO\u2084", "Ba\xB2\u207A+CrO\u2084\xB2\u207B \u2192 BaCrO\u2084\u2193", { d: 9 }, "crystal", "\u9EC4\u8272\u6C89\u6DC0");
  [["AgCl", "I", "AgI", "Cl", "AgCl+I\u207B \u2192 AgI+Cl\u207B", "\u767D\u8272\u6C89\u6DC0\u53D8\u9EC4\u8272"], ["AgI Ag", "S", null, null], ["ZnS", "Cu", "CuS", "Zn", "ZnS+Cu\xB2\u207A \u2192 CuS+Zn\xB2\u207A", "\u767D\u8272\u6C89\u6DC0\u53D8\u9ED1\u8272"], ["FeS", "Cu", "CuS", "Fe2", "FeS+Cu\xB2\u207A \u2192 CuS+Fe\xB2\u207A", "\u6C89\u6DC0\u989C\u8272\u52A0\u6DF1"]].forEach(([a, x, b, y, eq, see]) => b && R("*" + a + " " + x, "", "*" + b + " " + y, eq, { d: 7 }, "crystal", "\u6C89\u6DC0\u8F6C\u5316\uFF1A" + see));
  R("*AgCl S", "", "*Ag\u2082S Cl Cl", "2AgCl+S\xB2\u207B \u2192 Ag\u2082S+2Cl\u207B", { d: 8 }, "crystal", "\u6C89\u6DC0\u8F6C\u5316\u4E3A\u66F4\u96BE\u6EB6\u7684 Ag\u2082S");
  R("*Mg(OH)\u2082 Fe Fe", "", "*Fe(OH)\u2083 *Fe(OH)\u2083 Mg Mg Mg", "3Mg(OH)\u2082+2Fe\xB3\u207A \u2192 2Fe(OH)\u2083+3Mg\xB2\u207A", { d: 8 }, "crystal", "\u6C89\u6DC0\u8F6C\u5316\uFF1A\u767D\u8272\u53D8\u7EA2\u8910\u8272");
  R("*CaSO\u2084 CO3", "", "*CaCO\u2083 SO4", "CaSO\u2084+CO\u2083\xB2\u207B \u2192 CaCO\u2083+SO\u2084\xB2\u207B", { s: 8 }, "crystal", "\u9505\u57A2\u5904\u7406\u7684\u539F\u7406");
  Object.assign(C, { ClO: ["ClO\u207B", "\u6B21\u6C2F\u9178\u6839", 95, "\u9634"], HSO3: ["HSO\u2083\u207B", "\u4E9A\u786B\u9178\u6C22\u6839", 65, "\u9634"], Br2: ["Br\u2082", "\u6EB4", 15, "\u4EA7\u7269"], NO2i: ["NO\u2082\u207B", "\u4E9A\u785D\u9178\u6839", 35, "\u9634"], CuNH3: ["[Cu(NH\u2083)\u2084]\xB2\u207A", "\u94DC\u6C28\u79BB\u5B50", 235, "\u9633"], AgNH3: ["[Ag(NH\u2083)\u2082]\u207A", "\u94F6\u6C28\u79BB\u5B50", 215, "\u9633"], NH3w: C.NH3w, H2O2: C.H2O2, cHNO3: C.cHNO3, cH2SO4: C.cH2SO4 });
  RX.forEach((r) => {
    if (!r.eq) r.eq = (r.n[0].includes("Fe") ? "Fe" : "Al") + "+" + (r.n[1] == "cHNO3" ? "HNO\u2083(c)" : "H\u2082SO\u2084(c)") + " \u2192 \u2715";
  });
  RX.filter((r) => r.c == "EL").forEach((r) => r.eq = r.eq.replace("\u2014\u0394\u2192", "\u2014\u26A1\u2192"));
  const SEE = { crystal: "\u751F\u6210\u6C89\u6DC0", bubble: "\u4EA7\u751F\u6C14\u6CE1", water: "\u6EB6\u6DB2\u53D1\u751F\u53D8\u5316", gas: "\u653E\u51FA\u6C14\u4F53", fire: "\u989C\u8272\u9AA4\u53D8", boom: "\u5267\u70C8\u53CD\u5E94", flash: "\u95EA\u5149" };
  IR.forEach(([a, b, eq, e, ppt, col, fx, extra]) => {
    const g = [].concat(extra || []);
    if (ppt) g.push("*" + ppt);
    const m = eq.match(/(CO₂|SO₂|H₂S|NH₃)↑/);
    if (m) g.push("^" + m[1]);
    if (a == "H" && b == "OH") return R("H OH", "", "", eq, e, fx, "\u9178\u78B1\u4E2D\u548C\uFF0C\u653E\u70ED");
    if (a == "NH4" && b == "OH") return R("NH4 OH", "", "NH3w", "NH\u2084\u207A+OH\u207B \u2192 NH\u2083\xB7H\u2082O", { p: 2 }, "gas", "\u751F\u6210\u5F31\u78B1\u4E00\u6C34\u5408\u6C28\uFF0C\u4E0D\u52A0\u70ED\u51E0\u4E4E\u4E0D\u653E\u6C14");
    R(a + " " + b, "", g.join(" "), eq, e, fx, ppt ? "\u751F\u6210" + ppt + "\u6C89\u6DC0" : SEE[fx] || "");
  });
  Object.entries(DIS).forEach(([p, [back, eq]]) => R("*" + p + " H H", "", back + (eq.includes("CO\u2082") ? " ^CO\u2082" : eq.includes("SO\u2082") ? " ^SO\u2082" : eq.includes("H\u2082S") ? " ^H\u2082S" : ""), eq, { d: 6 }, "bubble", "\u9178\u6EB6\u89E3\u6C89\u6DC0"));
  const n0 = RX.length, w = "#eef2f0", T = (n, g, eq, see, fx = "crystal", c = "", d = 8) => R(n, c, g, eq, { d }, fx, see);
  C.HClO = ["HClO", "\u6B21\u6C2F\u9178", 100, "\u4EA7\u7269"];
  T("Ag Br", "*AgBr", "Ag\u207A+Br\u207B \u2192 AgBr\u2193", "\u6DE1\u9EC4\u8272\u6C89\u6DC0");
  T("Al AlO2 AlO2 AlO2", "*Al(OH)\u2083 *Al(OH)\u2083", "Al\xB3\u207A+3AlO\u2082\u207B+6H\u2082O \u2192 4Al(OH)\u2083\u2193", "\u53CC\u6C34\u89E3\uFF0C\u5927\u91CF\u767D\u8272\u7D6E\u72B6\u7269");
  T("Al SiO3", "*Al(OH)\u2083 *H\u2082SiO\u2083", "2Al\xB3\u207A+3SiO\u2083\xB2\u207B+6H\u2082O \u2192 2Al(OH)\u2083\u2193+3H\u2082SiO\u2083\u2193", "\u53CC\u6C34\u89E3");
  T("Fe AlO2", "*Fe(OH)\u2083 *Al(OH)\u2083", "Fe\xB3\u207A+3AlO\u2082\u207B+6H\u2082O \u2192 Fe(OH)\u2083\u2193+3Al(OH)\u2083\u2193", "\u53CC\u6C34\u89E3");
  T("Fe SiO3", "*Fe(OH)\u2083 *H\u2082SiO\u2083", "2Fe\xB3\u207A+3SiO\u2083\xB2\u207B+6H\u2082O \u2192 2Fe(OH)\u2083\u2193+3H\u2082SiO\u2083\u2193", "\u53CC\u6C34\u89E3");
  T("NH4 AlO2", "*Al(OH)\u2083 ^NH\u2083", "NH\u2084\u207A+AlO\u2082\u207B+H\u2082O \u2192 Al(OH)\u2083\u2193+NH\u2083\u2191", "\u53CC\u6C34\u89E3", "gas");
  T("NH4 SiO3", "*H\u2082SiO\u2083 ^NH\u2083 NH3w", "2NH\u2084\u207A+SiO\u2083\xB2\u207B \u2192 H\u2082SiO\u2083\u2193+2NH\u2083\u2191", "\u53CC\u6C34\u89E3", "gas");
  T("Ca SiO3", "*CaSiO\u2083", "Ca\xB2\u207A+SiO\u2083\xB2\u207B \u2192 CaSiO\u2083\u2193", "\u767D\u8272\u6C89\u6DC0");
  T("Al ClO", "*Al(OH)\u2083 HClO HClO HClO", "Al\xB3\u207A+3ClO\u207B+3H\u2082O \u2192 Al(OH)\u2083\u2193+3HClO", "\u53CC\u6C34\u89E3");
  T("Fe ClO", "*Fe(OH)\u2083 HClO HClO HClO", "Fe\xB3\u207A+3ClO\u207B+3H\u2082O \u2192 Fe(OH)\u2083\u2193+3HClO", "\u53CC\u6C34\u89E3");
  T("H ClO", "HClO", "H\u207A+ClO\u207B \u2192 HClO", "\u751F\u6210\u5F31\u9178\uFF0C\u6F02\u767D\u6027\u589E\u5F3A", "water");
  T("HClO", "H Cl ^O\u2082", "2HClO \u2014h\u03BD\u2192 2H\u207A+2Cl\u207B+O\u2082\u2191", "\u6B21\u6C2F\u9178\u89C1\u5149\u5206\u89E3", "flash", "LT");
  T("*Al Cu", "Al *Cu", "2Al+3Cu\xB2\u207A \u2192 2Al\xB3\u207A+3Cu", "\u94DD\u8868\u9762\u6790\u51FA\u7EA2\u8272\u94DC", "flash");
  T("*Mg Cu", "Mg *Cu", "Mg+Cu\xB2\u207A \u2192 Mg\xB2\u207A+Cu", "\u9541\u8868\u9762\u6790\u51FA\u94DC", "flash");
  T("*Zn Fe2", "Zn *Fe", "Zn+Fe\xB2\u207A \u2192 Zn\xB2\u207A+Fe", "\u7F6E\u6362\u51FA\u94C1", "flash");
  T("*Mg Fe2", "Mg *Fe", "Mg+Fe\xB2\u207A \u2192 Mg\xB2\u207A+Fe", "\u7F6E\u6362\u51FA\u94C1", "flash");
  T("*Fe Ag Ag", "Fe2 *Ag *Ag", "Fe+2Ag\u207A \u2192 Fe\xB2\u207A+2Ag", "\u6790\u51FA\u94F6");
  T("Br2 I I", "Br Br I2", "Br\u2082+2I\u207B \u2192 2Br\u207B+I\u2082", "\u6A59\u8272\u53D8\u68D5\u9EC4", "water");
  T("H2O2 I I H H", "I2", "H\u2082O\u2082+2I\u207B+2H\u207A \u2192 I\u2082+2H\u2082O", "\u6EB6\u6DB2\u53D8\u68D5\u9EC4", "water");
  T("H2O2 I I", "I2 OH OH", "H\u2082O\u2082+2I\u207B \u2192 I\u2082+2OH\u207B", "\u6EB6\u6DB2\u53D8\u68D5\u9EC4", "water");
  T("^SO\u2082 Fe Fe", "Fe2 Fe2 SO4 H H H H", "2Fe\xB3\u207A+SO\u2082+2H\u2082O \u2192 2Fe\xB2\u207A+SO\u2084\xB2\u207B+4H\u207A", "\u68D5\u9EC4\u53D8\u6D45\u7EFF", "water");
  T("^Cl\u2082 S", "*S Cl Cl", "Cl\u2082+S\xB2\u207B \u2192 S\u2193+2Cl\u207B", "\u6DE1\u9EC4\u8272\u6D51\u6D4A");
  T("^Cl\u2082 SO3", "Cl Cl SO4 H H", "Cl\u2082+SO\u2083\xB2\u207B+H\u2082O \u2192 2Cl\u207B+SO\u2084\xB2\u207B+2H\u207A", "\u9EC4\u7EFF\u8272\u892A\u53BB", "water");
  T("Br2 ^SO\u2082", "H H H H SO4 Br Br", "Br\u2082+SO\u2082+2H\u2082O \u2192 4H\u207A+SO\u2084\xB2\u207B+2Br\u207B", "\u6EB4\u6C34\u892A\u8272", "water");
  T("I2 ^SO\u2082", "H H H H SO4 I I", "I\u2082+SO\u2082+2H\u2082O \u2192 4H\u207A+SO\u2084\xB2\u207B+2I\u207B", "\u7898\u6C34\u892A\u8272", "water");
  T("*Cu(OH)\u2082", "*CuO", "Cu(OH)\u2082 \u2014\u0394\u2192 CuO+H\u2082O", "\u84DD\u8272\u56FA\u4F53\u53D8\u9ED1", "fire", "HT");
  T("*Fe(OH)\u2083", "*Fe\u2082O\u2083", "2Fe(OH)\u2083 \u2014\u0394\u2192 Fe\u2082O\u2083+3H\u2082O", "\u7EA2\u8910\u53D8\u7EA2\u68D5", "fire", "HT");
  T("*Al(OH)\u2083", "*Al\u2082O\u2083", "2Al(OH)\u2083 \u2014\u0394\u2192 Al\u2082O\u2083+3H\u2082O", "\u767D\u8272\u56FA\u4F53\u8131\u6C34", "fire", "HT");
  T("*Mg(OH)\u2082", "*MgO", "Mg(OH)\u2082 \u2014\u0394\u2192 MgO+H\u2082O", "\u8131\u6C34", "fire", "HT");
  T("*H\u2082SiO\u2083", "*SiO\u2082", "H\u2082SiO\u2083 \u2014\u0394\u2192 SiO\u2082+H\u2082O", "\u80F6\u72B6\u7269\u53D8\u5E72", "fire", "HT");
  T("Ca HCO3 HCO3", "*CaCO\u2083", "Ca(HCO\u2083)\u2082 \u2014\u0394\u2192 CaCO\u2083\u2193+CO\u2082\u2191+H\u2082O", "\u6C34\u57A2\u6790\u51FA", "gas", "HT");
  T("*Fe *S", "*FeS", "Fe+S \u2014\u0394\u2192 FeS", "\u7EA2\u70ED\u6301\u7EED\uFF0C\u751F\u6210\u9ED1\u8272\u56FA\u4F53", "fire", "HT");
  T("*Cu *S", "*Cu\u2082S", "2Cu+S \u2014\u0394\u2192 Cu\u2082S", "\u751F\u6210\u9ED1\u8272\u56FA\u4F53", "fire", "HT");
  T("*CaSiO\u2083 H H", "Ca *H\u2082SiO\u2083", "CaSiO\u2083+2H\u207A \u2192 Ca\xB2\u207A+H\u2082SiO\u2083\u2193", "\u5F3A\u9178\u5236\u5F31\u9178", "water");
  T("*FeS H H", "Fe2 ^H\u2082S", "FeS+2H\u207A \u2192 Fe\xB2\u207A+H\u2082S\u2191", "\u81ED\u9E21\u86CB\u6C14\u5473", "bubble");
  RX.unshift(...RX.splice(n0));
  for (const k of ["Br", "ClO", "AlO2", "SiO3"]) if (!POOL.includes(k)) POOL.push(k, k);
  const n1 = RX.length, E = (n, g, eq, see, e = { d: 11 }, fx = "elec", c = "") => R(n, c, g, eq, e, fx, see);
  C.CuCl4 = ["[CuCl\u2084]\xB2\u207B", "\u56DB\u6C2F\u5408\u94DC", 130, "\u4EA7\u7269"];
  E("*Zn *Fe H H", "Zn *Fe ^H\u2082", "Zn+2H\u207A \u2192 Zn\xB2\u207A+H\u2082\u2191", "\u539F\u7535\u6C60\uFF1A\u950C\u4F5C\u8D1F\u6781\u6EB6\u89E3\uFF0C\u94C1\u88AB\u4FDD\u62A4");
  E("*Fe *Cu H H", "Fe2 *Cu ^H\u2082", "Fe+2H\u207A \u2192 Fe\xB2\u207A+H\u2082\u2191", "\u539F\u7535\u6C60\uFF1A\u94C1\u4F5C\u8D1F\u6781\uFF0C\u94DC\u6781\u5192\u6C14\u6CE1");
  E("*Fe *C H H", "Fe2 *C ^H\u2082", "Fe+2H\u207A \u2192 Fe\xB2\u207A+H\u2082\u2191", "\u6790\u6C22\u8150\u8680\uFF1A\u78B3\u6781\u5192\u6C14\u6CE1");
  E("*Mg *Al H H", "Mg *Al ^H\u2082", "Mg+2H\u207A \u2192 Mg\xB2\u207A+H\u2082\u2191", "\u9178\u6027\u4E2D\uFF1A\u9541\u4F5C\u8D1F\u6781");
  E("*Mg *Al OH OH", "AlO2 AlO2 *Mg ^H\u2082", "2Al+2OH\u207B+2H\u2082O \u2192 2AlO\u2082\u207B+3H\u2082\u2191", "\u78B1\u6027\u4E2D\u53CD\u8FC7\u6765\uFF1A\u94DD\u4F5C\u8D1F\u6781\uFF0C\u9541\u4F5C\u6B63\u6781", { d: 13 });
  E("*Al *Cu cHNO3", "*\u949D\u5316Al Cu NO3 NO3 ^NO\u2082 ^NO\u2082", "Cu+4HNO\u2083 \u2192 Cu\xB2\u207A+2NO\u2083\u207B+2NO\u2082\u2191+2H\u2082O", "\u6D53\u785D\u9178\u4E2D\u94DD\u949D\u5316\uFF0C\u94DC\u53CD\u800C\u4F5C\u8D1F\u6781", { d: 14 });
  E("*Fe *C ^O\u2082", "*C *Fe(OH)\u2083", "4Fe+3O\u2082+6H\u2082O \u2192 4Fe(OH)\u2083", "\u5438\u6C27\u8150\u8680\uFF1A\u751F\u6210\u94C1\u9508", { d: 8, p: 2 });
  E("*Zn *Fe ^O\u2082", "*Fe *Zn(OH)\u2082", "2Zn+O\u2082+2H\u2082O \u2192 2Zn(OH)\u2082", "\u727A\u7272\u9633\u6781\uFF1A\u950C\u88AB\u8150\u8680\uFF0C\u94C1\u5B8C\u597D", { s: 14 });
  E("*C *C ^H\u2082 ^O\u2082", "*C *C", "2H\u2082+O\u2082 \u2192 2H\u2082O", "\u6C22\u6C27\u71C3\u6599\u7535\u6C60\uFF1A\u5316\u5B66\u80FD\u76F4\u63A5\u53D8\u7535\u80FD", { h: 12, s: 6 });
  E("Cu Cl Cl Cl Cl", "CuCl4", "Cu\xB2\u207A+4Cl\u207B \u21CC [CuCl\u2084]\xB2\u207B", "Cl\u207B \u6D53\u5EA6\u5927\uFF0C\u5E73\u8861\u53F3\u79FB\uFF0C\u84DD\u8272\u53D8\u7EFF", { s: 8 }, "water");
  E("Cu Cl", "CuCl4", "Cu\xB2\u207A+4Cl\u207B \u21CC [CuCl\u2084]\xB2\u207B", "\u5347\u6E29\u5411\u5438\u70ED\u65B9\u5411\u79FB\u52A8\uFF0C\u6EB6\u6DB2\u53D8\u7EFF", { s: 6 }, "water", "HT");
  E("CuCl4", "Cu Cl", "[CuCl\u2084]\xB2\u207B \u21CC Cu\xB2\u207A+4Cl\u207B", "\u964D\u6E29\u5E73\u8861\u5DE6\u79FB\uFF0C\u7EFF\u8272\u53D8\u56DE\u84DD\u8272", { d: 7 }, "water", "ICE");
  E("FeSCN OH OH OH", "*Fe(OH)\u2083 SCN SCN SCN", "Fe(SCN)\u2083+3OH\u207B \u2192 Fe(OH)\u2083\u2193+3SCN\u207B", "Fe\xB3\u207A \u6D53\u5EA6\u4E0B\u964D\uFF0C\u5E73\u8861\u5DE6\u79FB\uFF0C\u8840\u7EA2\u8272\u892A\u53BB", { d: 9 }, "crystal");
  E("FeSCN *Fe", "Fe2 Fe2 Fe2 SCN SCN SCN", "2Fe(SCN)\u2083+Fe \u2192 3Fe\xB2\u207A+6SCN\u207B", "\u94C1\u7C89\u6D88\u8017 Fe\xB3\u207A\uFF0C\u8840\u7EA2\u8272\u892A\u53BB", { s: 9 }, "water");
  RX.unshift(...RX.splice(n1));
  const n2 = RX.length, Q = (n, g, eq, see, x, c = "", fx = "water", e = { d: 9 }) => R(n, c, g, eq, e, fx, see, x);
  Object.assign(C, { cHCl: ["\u6D53HCl", "\u6D53\u76D0\u9178", 95, "\u5316\u5408\u7269"], MnO2: ["MnO\u2082", "\u4E8C\u6C27\u5316\u9530", 285, "\u5316\u5408\u7269"], Mn2: ["Mn\xB2\u207A", "\u9530\u79BB\u5B50", 330, "\u9633"] });
  Object.assign(CARD, { cHCl: "cHCl", MnO2: "*MnO\u2082" });
  Q("NH4 HCO3 OH", "NH4 CO3", "HCO\u2083\u207B+OH\u207B \u2192 CO\u2083\xB2\u207B+H\u2082O", "\u5C11\u91CF\u78B1\u5148\u548C HCO\u2083\u207B \u53CD\u5E94", 0);
  Q("^SO\u2082 *Ca(OH)\u2082", "*CaSO\u2083", "Ca(OH)\u2082+SO\u2082 \u2192 CaSO\u2083\u2193+H\u2082O", "\u767D\u8272\u6D51\u6D4A", 0, "", "crystal");
  Q("^SO\u2082 *Ca(OH)\u2082", "Ca HSO3 HSO3", "Ca(OH)\u2082+2SO\u2082 \u2192 Ca\xB2\u207A+2HSO\u2083\u207B", "SO\u2082 \u8FC7\u91CF\uFF0C\u4E0D\u6D51\u6D4A", 1);
  Q("SiO3 ^CO\u2082", "*H\u2082SiO\u2083 HCO3 HCO3", "SiO\u2083\xB2\u207B+2CO\u2082+2H\u2082O \u2192 H\u2082SiO\u2083\u2193+2HCO\u2083\u207B", "CO\u2082 \u8FC7\u91CF\uFF0C\u751F\u6210\u78B3\u9178\u6C22\u76D0", 1, "", "crystal");
  Q("ClO ^CO\u2082", "HClO HCO3", "ClO\u207B+CO\u2082+H\u2082O \u2192 HClO+HCO\u2083\u207B", "\u65E0\u8BBA\u7528\u91CF\u90FD\u53EA\u751F\u6210 HCO\u2083\u207B");
  Q("*C ^O\u2082", "^CO", "2C+O\u2082 \u2014\u0394\u2192 2CO", "\u78B3\u8FC7\u91CF\uFF0C\u4E0D\u5B8C\u5168\u71C3\u70E7", 1, "IG", "fire");
  Q("Fe2 Ag", "Fe *Ag", "Fe\xB2\u207A+Ag\u207A \u2192 Fe\xB3\u207A+Ag", "Ag\u207A \u8FC7\u91CF\u65F6\u7EE7\u7EED\u6C27\u5316 Fe\xB2\u207A", 1, "", "crystal");
  Q("*MnO\u2082 cHCl", "Mn2 Cl Cl ^Cl\u2082", "MnO\u2082+4HCl \u2014\u0394\u2192 Mn\xB2\u207A+2Cl\u207B+Cl\u2082\u2191+2H\u2082O", "\u9EC4\u7EFF\u8272\u6C14\u4F53\uFF1B\u7A00\u76D0\u9178\u4E0D\u53CD\u5E94", void 0, "HT", "gas");
  Q("*CaCO\u2083 cHCl", "Ca Cl Cl ^CO\u2082", "CaCO\u2083+2HCl \u2192 Ca\xB2\u207A+2Cl\u207B+CO\u2082\u2191+H\u2082O", "\u5267\u70C8\u5192\u6CE1", void 0, "", "bubble");
  Q("^NH\u2083 cHCl", "NH4 Cl", "NH\u2083+HCl \u2192 NH\u2084\u207A+Cl\u207B", "\u5927\u91CF\u767D\u70DF", void 0, "", "gas");
  Q("^H\u2082S cH2SO4", "*S ^SO\u2082", "H\u2082S+H\u2082SO\u2084 \u2192 S\u2193+SO\u2082\u2191+2H\u2082O", "\u6D53\u786B\u9178\u4E0D\u80FD\u5E72\u71E5 H\u2082S", void 0, "", "gas");
  Q("*S cH2SO4", "^SO\u2082 ^SO\u2082 ^SO\u2082", "S+2H\u2082SO\u2084 \u2014\u0394\u2192 3SO\u2082\u2191+2H\u2082O", "\u786B\u6EB6\u89E3\uFF0C\u653E\u51FA\u6C14\u4F53", void 0, "HT", "gas");
  Q("NaCl cH2SO4", "Na SO4 ^HCl", "NaCl+H\u2082SO\u2084 \u2014\u0394\u2192 NaHSO\u2084+HCl\u2191", "\u9AD8\u6CB8\u70B9\u9178\u5236\u6325\u53D1\u6027\u9178", void 0, "HT", "gas");
  Q("*Ag cHNO3", "Ag NO3 ^NO\u2082", "Ag+2HNO\u2083 \u2192 Ag\u207A+NO\u2083\u207B+NO\u2082\u2191+H\u2082O", "\u7EA2\u68D5\u8272\u6C14\u4F53", void 0, "", "gas");
  Q("*Ag H H NO3", "Ag ^NO", "3Ag+4H\u207A+NO\u2083\u207B \u2192 3Ag\u207A+NO\u2191+2H\u2082O", "\u7A00\u785D\u9178\u653E\u51FA\u65E0\u8272\u6C14\u4F53", void 0, "", "bubble");
  RX.unshift(...RX.splice(n2));
  for (const k of ["cHCl", "MnO2"]) POOL.push(k);
  RX.forEach((r) => r.eq = r.eq.replace(/（.*?）/g, "").replace(/，遇O₂变红褐Fe\(OH\)₃/, "").replace(/(→)Fe/, " $1 Fe"));
  RX.forEach((r) => r.heat = r.c == "ICE" ? 0 : ["boom", "thermite", "fire"].includes(r.fx) ? 1 : /吸热/.test(r.see) ? -1 : 0);
  const where = (f, t) => t[0] == "*" ? [f.ppt, t.slice(1)] : t[0] == "^" ? [f.gas, t.slice(1)] : [f.ions, t];
  const has = (f, need) => {
    const used = /* @__PURE__ */ new Map();
    return need.every((t) => {
      const [a, k] = where(f, t), n = (used.get(t) || 0) + 1;
      used.set(t, n);
      return a.filter((x) => x == k).length >= n;
    });
  };
  const empty = () => ({ ions: [], ppt: [], gas: [], t: 0, p: 0 });
  const clone = (f) => ({ ions: [...f.ions], ppt: [...f.ppt], gas: [...f.gas || []], t: f.t || 0, p: f.p || 0 });
  const STRICT = (r) => r.x !== void 0 || /CuCl₄|\*C \*C/.test(r.eq + r.n.join(" ")) || /AlO₂⁻\+4H|4OH⁻ → AlO|CO₃²⁻\+H₂O$|SO₃²⁻\+H₂O$/.test(r.eq);
  const loose = (r) => STRICT(r) ? r.n : [...new Set(r.n)];
  function react(f, cond, excess2, steps) {
    for (let i = 0; i < 8; i++) {
      const r = RX.find((r2) => !(r2.rv && steps.some((s) => s.rv == r2.rv)) && (!r2.c || r2.c == cond) && (r2.minT === void 0 || f.t >= r2.minT) && (r2.x === void 0 || r2.x == (excess2 ? 1 : 0)) && !(LOCK && r2.n.some((t) => t[0] == "*" && isPpt(t.slice(1)))) && has(f, loose(r2)));
      if (!r) break;
      for (const t of r.n) {
        const [a, k] = where(f, t), j = a.indexOf(k);
        if (j >= 0) a.splice(j, 1);
      }
      for (const t of r.g) {
        const [a, k] = where(f, t);
        a.push(k);
      }
      f.t = Math.max(-2, Math.min(3, f.t + r.heat));
      steps.push({ rv: r.rv, eq: r.eq, e: { ...r.e }, fx: r.fx, see: r.see, col: (IR.find((x) => r.g.includes("*" + x[4])) || [])[5] });
      if (cond && r.c == cond && cond != "HT") cond = "";
    }
    return steps;
  }
  function shift(f, steps) {
    const a = f.gas, swap = (x, y) => {
      let i;
      while ((i = a.indexOf(x)) >= 0) a[i] = y;
    };
    if (f.t >= 1 && a.includes("N\u2082O\u2084")) {
      swap("N\u2082O\u2084", "NO\u2082");
      steps.push({ eq: "N\u2082O\u2084 \u21CC 2NO\u2082", e: { d: 5 }, fx: "gas", see: "\u5347\u6E29\u5411\u5438\u70ED\u65B9\u5411\u79FB\u52A8\uFF0C\u7EA2\u68D5\u8272\u52A0\u6DF1", col: "#a04018" });
    } else if (f.t <= -1 && a.includes("NO\u2082")) {
      swap("NO\u2082", "N\u2082O\u2084");
      steps.push({ eq: "2NO\u2082 \u21CC N\u2082O\u2084", e: { s: 8 }, fx: "ice", see: "\u964D\u6E29\u5411\u653E\u70ED\u65B9\u5411\u79FB\u52A8\uFF0C\u989C\u8272\u53D8\u6D45" });
    }
  }
  function resolve(k, f0, excess2) {
    const f = clone(f0), steps = [], kind = C[k][3];
    if (k == "RT" || k == "PU" || k == "PD") pressCard(k, f, excess2, steps);
    else if (CONDS.includes(k)) {
      const before = f.t;
      if (k == "HT" || k == "HI" || k == "IG") f.t = Math.min(3, f.t + (k == "HI" ? 2 : 1));
      if (k == "ICE") f.t = Math.max(-2, f.t - 2);
      const cond = k == "HI" ? "HI" : k;
      react(f, cond, excess2, steps);
      if (k == "HI" && !steps.length) react(f, "HT", excess2, steps);
      if (f.t != before) shift(f, steps);
      if (k == "EL" && !steps.length) steps.push({ eq: "2H\u2082O \u2014\u26A1\u2192 2H\u2082\u2191+O\u2082\u2191", e: { s: 4 }, fx: "elec", see: "\u7535\u89E3\u6C34\uFF0C\u4E24\u6781\u5192\u6CE1" }), f.gas.push("H\u2082", "O\u2082");
    } else if (k == "EV") evaporate(f, steps);
    else if (k == "FL") {
      if (f.ppt.length && !LOCK) {
        steps.push({ eq: "\u25BD " + f.ppt.join(" "), e: { d: Math.min(15, f.ppt.length <= 3 ? 4 * f.ppt.length : 9 + f.ppt.length) }, fx: "water", see: "\u56FA\u4F53\u7559\u5728\u6EE4\u7EB8\u4E0A", filter: 1 });
        f.ppt = [];
      }
    } else {
      const items = (CARD[k] || k).split(" ");
      if (k == "NaCl") steps.push({ eq: "NaCl \u2192 Na\u207A+Cl\u207B", e: { h: 8 }, fx: "water", see: "\u751F\u7406\u76D0\u6C34\u8865\u5145\u4F53\u6DB2" });
      for (let n = 0; n < (excess2 ? 2 : 1); n++) for (const t of items) {
        const [a, x] = where(f, t);
        if (t == "OH" && !LOCK && !excess2 && !has(f, ["Al"]) && !has(f, ["H"])) {
          const p = ["Al(OH)\u2083", "Zn(OH)\u2082"].find((p2) => f.ppt.includes(p2));
          if (p) {
            f.ppt.splice(f.ppt.indexOf(p), 1);
            const al = p[0] == "A";
            f.ions.push(al ? "AlO2" : "ZnO2");
            steps.push({ eq: al ? "Al(OH)\u2083+OH\u207B \u2192 AlO\u2082\u207B+2H\u2082O" : "Zn(OH)\u2082+2OH\u207B \u2192 ZnO\u2082\xB2\u207B+2H\u2082O", e: { d: 6 }, fx: "water", see: "\u4E24\u6027\u6C22\u6C27\u5316\u7269\u6EB6\u4E8E\u5F3A\u78B1" });
            continue;
          }
        }
        a.push(x);
        react(f, "", excess2, steps);
      }
    }
    while (f.ions.length > 12) {
      const i = f.ions.findIndex((x) => x == "Na" || x == "K" || x == "NO3");
      f.ions.splice(Math.max(0, i), 1);
    }
    while (f.ppt.length > 6) f.ppt.shift();
    while (f.gas.length > 5) f.gas.shift();
    return { ...f, steps };
  }
  function evaporate(f, steps) {
    const out = [], take = (x) => f.ions.splice(f.ions.indexOf(x), 1), hot = (eq, see) => steps.push({ eq, e: { s: 4 }, fx: "gas", see });
    while (f.ions.includes("H") && f.ions.includes("Cl")) {
      take("H");
      take("Cl");
      hot("H\u207A+Cl\u207B \u2192 HCl\u2191", "\u6325\u53D1\u6027\u9178\u968F\u6C34\u6C7D\u9038\u51FA");
    }
    while (f.ions.filter((x) => x == "HCO3").length > 1) {
      take("HCO3");
      take("HCO3");
      f.ions.push("CO3");
      hot("2HCO\u2083\u207B \u2192 CO\u2083\xB2\u207B+CO\u2082\u2191+H\u2082O", "\u78B3\u9178\u6C22\u76D0\u53D7\u70ED\u5206\u89E3");
    }
    for (; ; ) {
      let p;
      for (const an of f.ions.filter(isAnion)) {
        const c = f.ions.find((x) => SALT[x + " " + an]);
        if (c) {
          p = [c, an];
          break;
        }
      }
      if (!p) break;
      out.push(SALT[p.join(" ")]);
      p.forEach(take);
    }
    if (out.length) steps.push({ eq: "\u2668 \u2192 " + out.join(" "), e: { s: 6 * out.length, d: 2 * out.length, h: out.includes("NaCl") ? 5 : 0 }, fx: "crystal", see: "\u6790\u51FA\u6676\u4F53", col: "#cfe8ff", evap: 1 });
  }
  function ph(f) {
    const n = (k) => f.ions.filter((x) => x == k).length, h = n("H") + 2 * n("cH2SO4") + n("cHNO3") + n("cHCl"), o = n("OH");
    const any = (a) => a.some((k) => f.ions.includes(k));
    let v = 7;
    if (h > o) v = -Math.log10(Math.min(1, 0.1 * (h - o)));
    else if (o > h) v = 14 + Math.log10(Math.min(1, 0.1 * (o - h)));
    else if (any(["AlO2", "SiO3", "CO3", "S", "PO4", "SO3", "HCO3", "NH3w", "ClO"])) v = any(["AlO2", "SiO3", "CO3", "S", "PO4"]) ? 11 : 8.5;
    else if (any(["Fe", "Al", "NH4", "Cu", "Zn", "HSO3", "Fe2"])) v = 4.5;
    return [`pH ${v.toFixed(1)}`, v < 6.5 ? 0 : v > 7.5 ? 290 : 120, v];
  }
  Object.assign(C, {
    Li: ["Li\u207A", "\u9502\u79BB\u5B50", 350, "\u9633"],
    Sr: ["Sr\xB2\u207A", "\u9536\u79BB\u5B50", 5, "\u9633"],
    Co: ["Co\xB2\u207A", "\u94B4\u79BB\u5B50", 335, "\u9633"],
    Ni: ["Ni\xB2\u207A", "\u954D\u79BB\u5B50", 140, "\u9633"],
    Hg: ["Hg\xB2\u207A", "\u6C5E\u79BB\u5B50", 215, "\u9633"],
    Ce: ["Ce\u2074\u207A", "\u94C8\u79BB\u5B50", 42, "\u9633"],
    MnO4: ["MnO\u2084\u207B", "\u9AD8\u9530\u9178\u6839", 290, "\u9634"],
    Au: ["Au", "\u91D1", 46, "\u5355\u8D28"],
    Cs: ["Cs", "\u94EF", 52, "\u5355\u8D28"],
    UO2: ["UO\u2082\xB2\u207A", "\u94C0\u9170", 72, "\u9633"],
    Th: ["Th\u2074\u207A", "\u948D\u79BB\u5B50", 95, "\u9633"],
    Ra: ["Ra\xB2\u207A", "\u956D\u79BB\u5B50", 120, "\u9633"],
    Csi: ["Cs\u207A", "\u94EF\u79BB\u5B50", 52, "\u4EA7\u7269"],
    Ce3: ["Ce\xB3\u207A", "\u4E9A\u94C8\u79BB\u5B50", 60, "\u4EA7\u7269"],
    CoCl4: ["[CoCl\u2084]\xB2\u207B", "\u56DB\u6C2F\u5408\u94B4", 220, "\u4EA7\u7269"],
    AuCl4: ["[AuCl\u2084]\u207B", "\u56DB\u6C2F\u5408\u91D1", 46, "\u4EA7\u7269"],
    UO2c: ["[UO\u2082(CO\u2083)\u2083]\u2074\u207B", "\u94C0\u9170\u7EDC\u79BB\u5B50", 70, "\u4EA7\u7269"]
  });
  Object.assign(CARD, { Au: "*Au", Cs: "*Cs" });
  Object.assign(AC, { Li: "#e06090", Sr: "#ff6a5a", Co: "#e870a0", Ni: "#50d080", Hg: "#c0c8d8", Ce: "#e8c060", Au: "#ffcc33", Cs: "#e8d890", U: "#b8ff30", Th: "#80ffb0", Ra: "#50ffd0" });
  const RADIO = ["UO2", "UO2c", "Th", "Ra"];
  const radiation = (f) => 3 * new Set(f.ions.filter((k) => RADIO.includes(k)).map((k) => k == "UO2c" ? "UO2" : k)).size;
  const RAREPPT = {
    "Li\u2082CO\u2083": "#f4f4f4",
    "Li\u2083PO\u2084": "#f0f0ec",
    "SrSO\u2084": "#f8f4f0",
    "SrCO\u2083": "#f4ece8",
    "Mn(OH)\u2082": "#eee4dc",
    "MnS": "#e8a890",
    "Co(OH)\u2082": "#e87890",
    "CoCO\u2083": "#c860a0",
    "CoS": "#18161c",
    "Ni(OH)\u2082": "#70d890",
    "NiCO\u2083": "#90e0b0",
    "NiS": "#201c18",
    "HgS": "#14121a",
    "HgI\u2082": "#f05020",
    "Hg": "#d0d8e8",
    "Ce(OH)\u2084": "#e8d060",
    "HgO": "#f0c820",
    "MnCO\u2083": "#f4e4e0",
    "Co": "#8890a0",
    "Ni": "#b8c0b0",
    "Au": "#ffcc33",
    "Cs": "#e8d890",
    "MnO\u2082": "#241c1c",
    "UO\u2082(OH)\u2082": "#e8e020",
    "(UO\u2082)\u2083(PO\u2084)\u2082": "#d8e840",
    "Th(OH)\u2084": "#eef4ee",
    "Th\u2083(PO\u2084)\u2084": "#e8f0e8",
    "RaSO\u2084": "#d8fff0",
    "RaCO\u2083": "#d0ffe8"
  };
  (() => {
    const m0 = RX.length, A = (n, g, eq, see, e = { d: 9 }, fx = "crystal", c = "") => R(n, c, g, eq, e, fx, see);
    const P = (a, b, p, eq, see, e) => A(a + " " + b, "*" + p, eq, see, e);
    P("Li", "CO3", "Li\u2082CO\u2083", "2Li\u207A+CO\u2083\xB2\u207B \u2192 Li\u2082CO\u2083\u2193", "\u5FAE\u6EB6\u7684\u767D\u8272\u6C89\u6DC0", { s: 9 });
    P("Li", "PO4", "Li\u2083PO\u2084", "3Li\u207A+PO\u2084\xB3\u207B \u2192 Li\u2083PO\u2084\u2193", "\u767D\u8272\u6C89\u6DC0", { s: 9 });
    P("Sr", "SO4", "SrSO\u2084", "Sr\xB2\u207A+SO\u2084\xB2\u207B \u2192 SrSO\u2084\u2193", "\u767D\u8272\u6C89\u6DC0", { d: 9 });
    P("Sr", "CO3", "SrCO\u2083", "Sr\xB2\u207A+CO\u2083\xB2\u207B \u2192 SrCO\u2083\u2193", "\u767D\u8272\u6C89\u6DC0", { s: 10 });
    P("Mn2", "OH", "Mn(OH)\u2082", "Mn\xB2\u207A+2OH\u207B \u2192 Mn(OH)\u2082\u2193", "\u767D\u8272\u6C89\u6DC0\uFF0C\u9047\u6C27\u6C14\u4F1A\u53D8\u68D5", { s: 8 });
    P("Mn2", "S", "MnS", "Mn\xB2\u207A+S\xB2\u207B \u2192 MnS\u2193", "\u8089\u8272\u6C89\u6DC0", { d: 8 });
    P("Co", "OH", "Co(OH)\u2082", "Co\xB2\u207A+2OH\u207B \u2192 Co(OH)\u2082\u2193", "\u7C89\u7EA2\u8272\u6C89\u6DC0", { d: 9 });
    P("Co", "CO3", "CoCO\u2083", "Co\xB2\u207A+CO\u2083\xB2\u207B \u2192 CoCO\u2083\u2193", "\u7D2B\u7EA2\u8272\u6C89\u6DC0", { s: 9 });
    P("Co", "S", "CoS", "Co\xB2\u207A+S\xB2\u207B \u2192 CoS\u2193", "\u9ED1\u8272\u6C89\u6DC0", { d: 9 });
    P("Ni", "OH", "Ni(OH)\u2082", "Ni\xB2\u207A+2OH\u207B \u2192 Ni(OH)\u2082\u2193", "\u82F9\u679C\u7EFF\u6C89\u6DC0", { d: 9 });
    P("Ni", "CO3", "NiCO\u2083", "Ni\xB2\u207A+CO\u2083\xB2\u207B \u2192 NiCO\u2083\u2193", "\u6D45\u7EFF\u8272\u6C89\u6DC0", { s: 9 });
    P("Ni", "S", "NiS", "Ni\xB2\u207A+S\xB2\u207B \u2192 NiS\u2193", "\u9ED1\u8272\u6C89\u6DC0", { d: 9 });
    P("Hg", "S", "HgS", "Hg\xB2\u207A+S\xB2\u207B \u2192 HgS\u2193", "\u6781\u96BE\u6EB6\u7684\u9ED1\u8272\u6C89\u6DC0\uFF0C\u5267\u6BD2\u88AB\u9501\u4F4F", { d: 12, p: 2 });
    P("Hg", "I", "HgI\u2082", "Hg\xB2\u207A+2I\u207B \u2192 HgI\u2082\u2193", "\u6A59\u7EA2\u8272\u6C89\u6DC0\uFF0C\u6709\u6BD2", { d: 10, p: 3 });
    A("*Cu Hg", "Cu *Hg", "Cu+Hg\xB2\u207A \u2192 Cu\xB2\u207A+Hg", "\u94DC\u7247\u8868\u9762\u6302\u4E0A\u6C34\u94F6", { d: 9, p: 2 }, "flash");
    A("*Mn(OH)\u2082 ^O\u2082", "*MnO\u2082", "2Mn(OH)\u2082+O\u2082 \u2192 2MnO\u2082+2H\u2082O", "\u767D\u8272\u6C89\u6DC0\u53D8\u68D5\u9ED1", { d: 8 });
    A("Co Cl", "CoCl4", "Co\xB2\u207A+4Cl\u207B \u21CC [CoCl\u2084]\xB2\u207B", "\u53D7\u70ED\u7531\u7C89\u7EA2\u53D8\u84DD\uFF0C\u53D8\u8272\u7845\u80F6\u7684\u539F\u7406", { d: 8, s: 4 }, "water", "HT");
    A("CoCl4", "Co Cl", "[CoCl\u2084]\xB2\u207B \u21CC Co\xB2\u207A+4Cl\u207B", "\u964D\u6E29\u7531\u84DD\u53D8\u56DE\u7C89\u7EA2", { s: 8 }, "water", "ICE");
    P("Ce", "OH", "Ce(OH)\u2084", "Ce\u2074\u207A+4OH\u207B \u2192 Ce(OH)\u2084\u2193", "\u9EC4\u8272\u6C89\u6DC0", { d: 10 });
    A("Ce Fe2", "Ce3 Fe", "Ce\u2074\u207A+Fe\xB2\u207A \u2192 Ce\xB3\u207A+Fe\xB3\u207A", "\u94C8\u91CF\u6CD5\uFF1A\u7A00\u571F\u4E5F\u80FD\u5F53\u6C27\u5316\u5242", { d: 12 }, "water");
    A("Ce I", "Ce3 I2", "2Ce\u2074\u207A+2I\u207B \u2192 2Ce\xB3\u207A+I\u2082", "\u6EB6\u6DB2\u53D8\u68D5\u9EC4", { d: 12 }, "fire");
    A("MnO4 Fe2 H H", "Mn2 Fe Fe", "MnO\u2084\u207B+5Fe\xB2\u207A+8H\u207A \u2192 Mn\xB2\u207A+5Fe\xB3\u207A+4H\u2082O", "\u7D2B\u7EA2\u8272\u892A\u53BB", { d: 13 }, "water");
    A("MnO4 I H H", "Mn2 I2", "2MnO\u2084\u207B+10I\u207B+16H\u207A \u2192 2Mn\xB2\u207A+5I\u2082+8H\u2082O", "\u7D2B\u7EA2\u53D8\u68D5\u9EC4", { d: 13 }, "fire");
    A("MnO4 SO3 H H", "Mn2 SO4", "2MnO\u2084\u207B+5SO\u2083\xB2\u207B+6H\u207A \u2192 2Mn\xB2\u207A+5SO\u2084\xB2\u207B+3H\u2082O", "\u7D2B\u7EA2\u8272\u892A\u53BB", { d: 12 }, "water");
    A("MnO4 H2O2 H H", "Mn2 ^O\u2082 ^O\u2082", "2MnO\u2084\u207B+5H\u2082O\u2082+6H\u207A \u2192 2Mn\xB2\u207A+5O\u2082\u2191+8H\u2082O", "\u7D2B\u8272\u892A\u53BB\uFF0C\u5927\u91CF\u6C14\u6CE1", { d: 13 }, "bubble");
    A("MnO4 ^SO\u2082", "Mn2 SO4 SO4 H H", "2MnO\u2084\u207B+5SO\u2082+2H\u2082O \u2192 2Mn\xB2\u207A+5SO\u2084\xB2\u207B+4H\u207A", "SO\u2082 \u4F7F\u9AD8\u9530\u9178\u94BE\u892A\u8272", { d: 12 }, "water");
    A("MnO4 Mn2", "*MnO\u2082", "2MnO\u2084\u207B+3Mn\xB2\u207A+2H\u2082O \u2192 5MnO\u2082\u2193+4H\u207A", "\u7D2B\u8272\u4E2D\u6790\u51FA\u68D5\u9ED1\u56FA\u4F53", { d: 11 });
    A("*Au cHNO3 cHCl", "AuCl4 H ^NO", "Au+HNO\u2083+4HCl \u2192 HAuCl\u2084+NO\u2191+2H\u2082O", "\u738B\u6C34\u6EB6\u91D1\uFF1A\u9EC4\u91D1\u4E5F\u625B\u4E0D\u4F4F", { d: 22 }, "boom");
    A("*Cs", "Csi OH ^H\u2082", "2Cs+2H\u2082O \u2192 2Cs\u207A+2OH\u207B+H\u2082\u2191", "\u94EF\u9047\u6C34\u76F4\u63A5\u7206\u70B8", { d: 14 }, "boom");
    P("UO2", "OH", "UO\u2082(OH)\u2082", "UO\u2082\xB2\u207A+2OH\u207B \u2192 UO\u2082(OH)\u2082\u2193", "\u9EC4\u8272\u6C89\u6DC0\uFF0C\u8F90\u5C04\u88AB\u5C01\u4F4F", { d: 11 });
    P("UO2", "PO4", "(UO\u2082)\u2083(PO\u2084)\u2082", "3UO\u2082\xB2\u207A+2PO\u2084\xB3\u207B \u2192 (UO\u2082)\u2083(PO\u2084)\u2082\u2193", "\u9EC4\u7EFF\u8272\u6C89\u6DC0\uFF0C\u8F90\u5C04\u88AB\u5C01\u4F4F", { d: 11 });
    A("UO2 CO3", "UO2c", "UO\u2082\xB2\u207A+3CO\u2083\xB2\u207B \u2192 [UO\u2082(CO\u2083)\u2083]\u2074\u207B", "\u94C0\u9170\u88AB\u78B3\u9178\u6839\u7EDC\u5408\uFF0C\u4ECD\u5728\u6EB6\u6DB2\u91CC\u653E\u5C04", { s: 6 }, "water");
    P("Th", "OH", "Th(OH)\u2084", "Th\u2074\u207A+4OH\u207B \u2192 Th(OH)\u2084\u2193", "\u767D\u8272\u6C89\u6DC0\uFF0C\u8F90\u5C04\u88AB\u5C01\u4F4F", { d: 11 });
    P("Th", "PO4", "Th\u2083(PO\u2084)\u2084", "3Th\u2074\u207A+4PO\u2084\xB3\u207B \u2192 Th\u2083(PO\u2084)\u2084\u2193", "\u767D\u8272\u6C89\u6DC0\uFF0C\u8F90\u5C04\u88AB\u5C01\u4F4F", { d: 11 });
    P("Ra", "SO4", "RaSO\u2084", "Ra\xB2\u207A+SO\u2084\xB2\u207B \u2192 RaSO\u2084\u2193", "\u6781\u96BE\u6EB6\uFF0C\u5C45\u91CC\u592B\u5987\u63D0\u53D6\u956D\u65F6\u5C31\u5229\u7528\u4E86\u96BE\u6EB6\u7684\u786B\u9178\u76D0", { d: 13 });
    P("Ra", "CO3", "RaCO\u2083", "Ra\xB2\u207A+CO\u2083\xB2\u207B \u2192 RaCO\u2083\u2193", "\u767D\u8272\u6C89\u6DC0\uFF0C\u8F90\u5C04\u88AB\u5C01\u4F4F", { s: 12 });
    P("Hg", "OH", "HgO", "Hg\xB2\u207A+2OH\u207B \u2192 HgO\u2193+H\u2082O", "\u9EC4\u8272\u6C89\u6DC0\uFF1AHg(OH)\u2082 \u4E0D\u7A33\u5B9A\uFF0C\u76F4\u63A5\u5206\u89E3", { d: 9, p: 2 });
    P("Mn2", "CO3", "MnCO\u2083", "Mn\xB2\u207A+CO\u2083\xB2\u207B \u2192 MnCO\u2083\u2193", "\u767D\u8272\u6C89\u6DC0", { s: 8 });
    A("MnO4 cHCl", "Mn2 ^Cl\u2082", "2MnO\u2084\u207B+10Cl\u207B+16H\u207A \u2192 2Mn\xB2\u207A+5Cl\u2082\u2191+8H\u2082O", "\u9AD8\u9530\u9178\u94BE\u9047\u6D53\u76D0\u9178\u653E\u51FA\u9EC4\u7EFF\u8272\u6BD2\u6C14", { d: 10, p: 3 }, "gas");
    A("*Fe Ni", "Fe2 *Ni", "Fe+Ni\xB2\u207A \u2192 Fe\xB2\u207A+Ni", "\u94C1\u8868\u9762\u6790\u51FA\u954D", { d: 8 }, "flash");
    A("*Zn Ni", "Zn *Ni", "Zn+Ni\xB2\u207A \u2192 Zn\xB2\u207A+Ni", "\u950C\u8868\u9762\u6790\u51FA\u954D", { d: 8 }, "flash");
    A("*Zn Co", "Zn *Co", "Zn+Co\xB2\u207A \u2192 Zn\xB2\u207A+Co", "\u950C\u8868\u9762\u6790\u51FA\u94B4", { d: 8 }, "flash");
    A("*Fe Hg", "Fe2 *Hg", "Fe+Hg\xB2\u207A \u2192 Fe\xB2\u207A+Hg", "\u6790\u51FA\u6DB2\u6001\u7684\u6C5E", { d: 9, p: 2 }, "flash");
    A("*Zn Hg", "Zn *Hg", "Zn+Hg\xB2\u207A \u2192 Zn\xB2\u207A+Hg", "\u6790\u51FA\u6DB2\u6001\u7684\u6C5E", { d: 9, p: 2 }, "flash");
    const mine = RX.splice(m0);
    mine.forEach((r) => r.heat = r.fx == "boom" ? 1 : 0);
    RX.unshift(...mine);
    const D = (p, back, need, eq, see) => {
      R("*" + p + " " + Array(need).fill("H").join(" "), "", back, eq, { d: 6 }, "bubble", see);
      RX.at(-1).heat = 0;
    };
    for (const [p, k, n, eq] of [["Mn(OH)\u2082", "Mn2", 2, "Mn(OH)\u2082+2H\u207A \u2192 Mn\xB2\u207A+2H\u2082O"], ["Co(OH)\u2082", "Co", 2, "Co(OH)\u2082+2H\u207A \u2192 Co\xB2\u207A+2H\u2082O"], ["Ni(OH)\u2082", "Ni", 2, "Ni(OH)\u2082+2H\u207A \u2192 Ni\xB2\u207A+2H\u2082O"], ["HgO", "Hg", 2, "HgO+2H\u207A \u2192 Hg\xB2\u207A+H\u2082O"], ["Ce(OH)\u2084", "Ce", 4, "Ce(OH)\u2084+4H\u207A \u2192 Ce\u2074\u207A+4H\u2082O"]]) D(p, k, n, eq, "\u9178\u6EB6\u89E3\u6C89\u6DC0");
    D("UO\u2082(OH)\u2082", "UO2", 2, "UO\u2082(OH)\u2082+2H\u207A \u2192 UO\u2082\xB2\u207A+2H\u2082O", "\u6C89\u6DC0\u88AB\u9178\u6EB6\u5F00\uFF0C\u8F90\u5C04\u56DE\u6765\u4E86");
    D("Th(OH)\u2084", "Th", 4, "Th(OH)\u2084+4H\u207A \u2192 Th\u2074\u207A+4H\u2082O", "\u6C89\u6DC0\u88AB\u9178\u6EB6\u5F00\uFF0C\u8F90\u5C04\u56DE\u6765\u4E86");
    D("(UO\u2082)\u2083(PO\u2084)\u2082", "UO2 UO2 UO2", 6, "(UO\u2082)\u2083(PO\u2084)\u2082+6H\u207A \u2192 3UO\u2082\xB2\u207A+2H\u2083PO\u2084", "\u6C89\u6DC0\u88AB\u9178\u6EB6\u5F00\uFF0C\u8F90\u5C04\u56DE\u6765\u4E86");
    D("RaCO\u2083", "Ra ^CO\u2082", 2, "RaCO\u2083+2H\u207A \u2192 Ra\xB2\u207A+CO\u2082\u2191+H\u2082O", "\u6C89\u6DC0\u88AB\u9178\u6EB6\u5F00\uFF0C\u8F90\u5C04\u56DE\u6765\u4E86");
    D("Li\u2082CO\u2083", "Li Li ^CO\u2082", 2, "Li\u2082CO\u2083+2H\u207A \u2192 2Li\u207A+CO\u2082\u2191+H\u2082O", "\u5192\u51FA\u6C14\u6CE1");
    D("Li\u2083PO\u2084", "Li Li Li", 3, "Li\u2083PO\u2084+3H\u207A \u2192 3Li\u207A+H\u2083PO\u2084", "\u6C89\u6DC0\u6EB6\u89E3");
    D("SrCO\u2083", "Sr ^CO\u2082", 2, "SrCO\u2083+2H\u207A \u2192 Sr\xB2\u207A+CO\u2082\u2191+H\u2082O", "\u5192\u51FA\u6C14\u6CE1");
    D("MnCO\u2083", "Mn2 ^CO\u2082", 2, "MnCO\u2083+2H\u207A \u2192 Mn\xB2\u207A+CO\u2082\u2191+H\u2082O", "\u5192\u51FA\u6C14\u6CE1");
    D("CoCO\u2083", "Co ^CO\u2082", 2, "CoCO\u2083+2H\u207A \u2192 Co\xB2\u207A+CO\u2082\u2191+H\u2082O", "\u5192\u51FA\u6C14\u6CE1");
    D("NiCO\u2083", "Ni ^CO\u2082", 2, "NiCO\u2083+2H\u207A \u2192 Ni\xB2\u207A+CO\u2082\u2191+H\u2082O", "\u5192\u51FA\u6C14\u6CE1");
    D("MnS", "Mn2 ^H\u2082S", 2, "MnS+2H\u207A \u2192 Mn\xB2\u207A+H\u2082S\u2191", "\u81ED\u9E21\u86CB\u6C14\u5473");
  })();
  const NEWCARDS = ["Li", "Sr", "Mn2", "Co", "Ni", "Hg", "Ce", "MnO4", "Au", "Cs", "UO2", "Th", "Ra"];
  POOL.push(...NEWCARDS);
  RARE.push(...NEWCARDS.filter((k) => k != "Mn2"));
  Object.assign(C, { CoSCN4: ["[Co(SCN)\u2084]\xB2\u207B", "\u56DB\u786B\u6C30\u5408\u94B4", 220, "\u4EA7\u7269"], CoNH3: ["[Co(NH\u2083)\u2086]\xB2\u207A", "\u516D\u6C28\u5408\u94B4", 40, "\u4EA7\u7269"], NiNH3: ["[Ni(NH\u2083)\u2086]\xB2\u207A", "\u516D\u6C28\u5408\u954D", 240, "\u4EA7\u7269"], HgI4: ["[HgI\u2084]\xB2\u207B", "\u56DB\u7898\u5408\u6C5E", 60, "\u4EA7\u7269"] });
  Object.assign(RAREPPT, { "Sr\u2083(PO\u2084)\u2082": "#f4f0ec", "SrSO\u2083": "#f4f0f0", "SrSiO\u2083": "#f0ece8", "SrCrO\u2084": "#f0d030", "Mn\u2083(PO\u2084)\u2082": "#f0dcd8", "MnSO\u2083": "#f0e4e0", "MnSiO\u2083": "#e8c8c0", "Co\u2083(PO\u2084)\u2082": "#8c3ca0", "CoSiO\u2083": "#3458c0", "Ni\u2083(PO\u2084)\u2082": "#90d890", "NiSiO\u2083": "#80c8a0", "Hg(SCN)\u2082": "#f8f8f4", "Hg\u2083(PO\u2084)\u2082": "#f4f0e8", "HgCrO\u2084": "#e85818", "Ce(OH)\u2083": "#f2f2ee", "Ce\u2083(PO\u2084)\u2084": "#f0e070", "RaCrO\u2084": "#e8f040" });
  Object.assign(SALT, { "Li Cl": "LiCl", "Sr Cl": "SrCl\u2082", "Sr NO3": "Sr(NO\u2083)\u2082", "Mn2 SO4": "MnSO\u2084", "Co Cl": "CoCl\u2082", "Ni SO4": "NiSO\u2084", "UO2 NO3": "UO\u2082(NO\u2083)\u2082", "Csi Cl": "CsCl" });
  (() => {
    const m0 = RX.length, A = (n, g, eq, see, e = { d: 9 }, fx = "crystal", c = "", x) => {
      R(n, c, g, eq, e, fx, see, x);
      RX.at(-1).heat = fx == "boom" ? 1 : 0;
    };
    const P = (a, b, p, eq, see, e) => A(a + " " + b, "*" + p, eq, see, e);
    P("Sr", "PO4", "Sr\u2083(PO\u2084)\u2082", "3Sr\xB2\u207A+2PO\u2084\xB3\u207B \u2192 Sr\u2083(PO\u2084)\u2082\u2193", "\u767D\u8272\u6C89\u6DC0", { s: 9 });
    P("Sr", "SO3", "SrSO\u2083", "Sr\xB2\u207A+SO\u2083\xB2\u207B \u2192 SrSO\u2083\u2193", "\u767D\u8272\u6C89\u6DC0", { s: 8 });
    P("Sr", "SiO3", "SrSiO\u2083", "Sr\xB2\u207A+SiO\u2083\xB2\u207B \u2192 SrSiO\u2083\u2193", "\u767D\u8272\u6C89\u6DC0", { s: 8 });
    P("Sr", "CrO4", "SrCrO\u2084", "Sr\xB2\u207A+CrO\u2084\xB2\u207B \u2192 SrCrO\u2084\u2193", "\u9EC4\u8272\u6C89\u6DC0", { d: 8 });
    P("Mn2", "PO4", "Mn\u2083(PO\u2084)\u2082", "3Mn\xB2\u207A+2PO\u2084\xB3\u207B \u2192 Mn\u2083(PO\u2084)\u2082\u2193", "\u6D45\u7C89\u8272\u6C89\u6DC0", { d: 8 });
    P("Mn2", "SO3", "MnSO\u2083", "Mn\xB2\u207A+SO\u2083\xB2\u207B \u2192 MnSO\u2083\u2193", "\u767D\u8272\u6C89\u6DC0", { s: 7 });
    P("Mn2", "SiO3", "MnSiO\u2083", "Mn\xB2\u207A+SiO\u2083\xB2\u207B \u2192 MnSiO\u2083\u2193", "\u6D45\u7C89\u8272\u80F6\u72B6\u6C89\u6DC0", { s: 8 });
    P("Co", "PO4", "Co\u2083(PO\u2084)\u2082", "3Co\xB2\u207A+2PO\u2084\xB3\u207B \u2192 Co\u2083(PO\u2084)\u2082\u2193", "\u7D2B\u8272\u6C89\u6DC0", { d: 9 });
    P("Co", "SiO3", "CoSiO\u2083", "Co\xB2\u207A+SiO\u2083\xB2\u207B \u2192 CoSiO\u2083\u2193", "\u84DD\u7D2B\u8272\u6C89\u6DC0\uFF0C\u6C34\u4E2D\u82B1\u56ED", { d: 8 });
    P("Ni", "PO4", "Ni\u2083(PO\u2084)\u2082", "3Ni\xB2\u207A+2PO\u2084\xB3\u207B \u2192 Ni\u2083(PO\u2084)\u2082\u2193", "\u7EFF\u8272\u6C89\u6DC0", { d: 9 });
    P("Ni", "SiO3", "NiSiO\u2083", "Ni\xB2\u207A+SiO\u2083\xB2\u207B \u2192 NiSiO\u2083\u2193", "\u7EFF\u8272\u80F6\u72B6\u6C89\u6DC0\uFF0C\u6C34\u4E2D\u82B1\u56ED", { d: 8 });
    P("Hg", "PO4", "Hg\u2083(PO\u2084)\u2082", "3Hg\xB2\u207A+2PO\u2084\xB3\u207B \u2192 Hg\u2083(PO\u2084)\u2082\u2193", "\u767D\u8272\u6C89\u6DC0\uFF0C\u6709\u6BD2", { d: 9, p: 2 });
    P("Hg", "CrO4", "HgCrO\u2084", "Hg\xB2\u207A+CrO\u2084\xB2\u207B \u2192 HgCrO\u2084\u2193", "\u6A59\u7EA2\u8272\u6C89\u6DC0\uFF0C\u6709\u6BD2", { d: 10, p: 2 });
    P("Ce", "PO4", "Ce\u2083(PO\u2084)\u2084", "3Ce\u2074\u207A+4PO\u2084\xB3\u207B \u2192 Ce\u2083(PO\u2084)\u2084\u2193", "\u9EC4\u8272\u6C89\u6DC0", { d: 10 });
    P("Ra", "CrO4", "RaCrO\u2084", "Ra\xB2\u207A+CrO\u2084\xB2\u207B \u2192 RaCrO\u2084\u2193", "\u9EC4\u8272\u6C89\u6DC0\uFF0C\u8F90\u5C04\u88AB\u5C01\u4F4F", { d: 11 });
    A("Ce3 OH", "*Ce(OH)\u2083", "Ce\xB3\u207A+3OH\u207B \u2192 Ce(OH)\u2083\u2193", "\u767D\u8272\u6C89\u6DC0", { s: 8 });
    A("Hg SCN", "*Hg(SCN)\u2082", "Hg\xB2\u207A+2SCN\u207B \u2192 Hg(SCN)\u2082\u2193", "\u70B9\u71C3\u4F1A\u957F\u51FA\u201C\u6CD5\u8001\u4E4B\u86C7\u201D", { d: 10, p: 2 });
    A("*Hg(SCN)\u2082", "*HgS *C", "2Hg(SCN)\u2082 \u2014\u0394\u2192 2HgS+C\u2083N\u2084+CS\u2082", "\u6CD5\u8001\u4E4B\u86C7\uFF1A\u7070\u9EC4\u8272\u957F\u6761\u75AF\u72C2\u751F\u957F", { d: 16, p: 3 }, "boom", "IG");
    P("Mn2", "HCO3", "MnCO\u2083", "Mn\xB2\u207A+2HCO\u2083\u207B \u2192 MnCO\u2083\u2193+CO\u2082\u2191+H\u2082O", "\u6C89\u6DC0\u548C\u6C14\u6CE1", { d: 8 });
    P("Co", "HCO3", "CoCO\u2083", "Co\xB2\u207A+2HCO\u2083\u207B \u2192 CoCO\u2083\u2193+CO\u2082\u2191+H\u2082O", "\u6C89\u6DC0\u548C\u6C14\u6CE1", { d: 8 });
    P("Ni", "HCO3", "NiCO\u2083", "Ni\xB2\u207A+2HCO\u2083\u207B \u2192 NiCO\u2083\u2193+CO\u2082\u2191+H\u2082O", "\u6C89\u6DC0\u548C\u6C14\u6CE1", { d: 8 });
    for (const [k, p, eq, see] of [["Mn2", "Mn(OH)\u2082", "Mn\xB2\u207A+2NH\u2083\xB7H\u2082O \u2192 Mn(OH)\u2082\u2193+2NH\u2084\u207A", "\u767D\u8272\u6C89\u6DC0"], ["Th", "Th(OH)\u2084", "Th\u2074\u207A+4NH\u2083\xB7H\u2082O \u2192 Th(OH)\u2084\u2193+4NH\u2084\u207A", "\u767D\u8272\u6C89\u6DC0\uFF0C\u8F90\u5C04\u88AB\u5C01\u4F4F"], ["UO2", "UO\u2082(OH)\u2082", "UO\u2082\xB2\u207A+2NH\u2083\xB7H\u2082O \u2192 UO\u2082(OH)\u2082\u2193+2NH\u2084\u207A", "\u9EC4\u8272\u6C89\u6DC0\uFF0C\u8F90\u5C04\u88AB\u5C01\u4F4F"], ["Ce", "Ce(OH)\u2084", "Ce\u2074\u207A+4NH\u2083\xB7H\u2082O \u2192 Ce(OH)\u2084\u2193+4NH\u2084\u207A", "\u9EC4\u8272\u6C89\u6DC0"]]) A("NH3w " + k, "*" + p + " NH4", eq, see, { d: 9 });
    for (const [k, p, cx, eq1, eq2, see1, see2] of [["Co", "Co(OH)\u2082", "CoNH3", "Co\xB2\u207A+2NH\u2083\xB7H\u2082O \u2192 Co(OH)\u2082\u2193+2NH\u2084\u207A", "Co\xB2\u207A+6NH\u2083\xB7H\u2082O \u2192 [Co(NH\u2083)\u2086]\xB2\u207A+6H\u2082O", "\u7C89\u7EA2\u8272\u6C89\u6DC0", "\u8FC7\u91CF\u6C28\u6C34\uFF1A\u6C89\u6DC0\u6EB6\u89E3\u6210\u9EC4\u8910\u8272"], ["Ni", "Ni(OH)\u2082", "NiNH3", "Ni\xB2\u207A+2NH\u2083\xB7H\u2082O \u2192 Ni(OH)\u2082\u2193+2NH\u2084\u207A", "Ni\xB2\u207A+6NH\u2083\xB7H\u2082O \u2192 [Ni(NH\u2083)\u2086]\xB2\u207A+6H\u2082O", "\u7EFF\u8272\u6C89\u6DC0", "\u8FC7\u91CF\u6C28\u6C34\uFF1A\u6C89\u6DC0\u6EB6\u89E3\u6210\u84DD\u7D2B\u8272"]]) {
      A("NH3w " + k, "*" + p + " NH4", eq1, see1, { d: 8 }, "crystal", "", 0);
      A("NH3w " + k, cx, eq2, see2, { d: 11 }, "water", "", 1);
    }
    A("Co SCN", "CoSCN4", "Co\xB2\u207A+4SCN\u207B \u2192 [Co(SCN)\u2084]\xB2\u207B", "\u6EB6\u6DB2\u53D8\u84DD\uFF1A\u68C0\u9A8C\u94B4\u79BB\u5B50", { d: 9 }, "water");
    A("Hg I", "HgI4", "Hg\xB2\u207A+4I\u207B \u2192 [HgI\u2084]\xB2\u207B", "I\u207B \u8FC7\u91CF\uFF0C\u6C89\u6DC0\u4E0D\u51FA\u73B0", { s: 10 }, "water", "", 1);
    A("*HgI\u2082 I", "HgI4", "HgI\u2082+2I\u207B \u2192 [HgI\u2084]\xB2\u207B", "\u6A59\u7EA2\u8272\u6C89\u6DC0\u6EB6\u89E3", { s: 9 }, "water");
    A("^H\u2082S Hg", "*HgS H H", "Hg\xB2\u207A+H\u2082S \u2192 HgS\u2193+2H\u207A", "\u9ED1\u8272\u6C89\u6DC0", { d: 11, p: 2 });
    A("Mn2 ClO", "*MnO\u2082 Cl H H", "Mn\xB2\u207A+ClO\u207B+H\u2082O \u2192 MnO\u2082\u2193+Cl\u207B+2H\u207A", "\u68D5\u9ED1\u8272\u6C89\u6DC0", { d: 9 });
    A("*Mn(OH)\u2082 H2O2", "*MnO\u2082", "Mn(OH)\u2082+H\u2082O\u2082 \u2192 MnO\u2082+2H\u2082O", "\u767D\u8272\u6C89\u6DC0\u53D8\u68D5\u9ED1", { d: 9 });
    A("Ce SO3", "Ce3 Ce3 SO4 H H", "2Ce\u2074\u207A+SO\u2083\xB2\u207B+H\u2082O \u2192 2Ce\xB3\u207A+SO\u2084\xB2\u207B+2H\u207A", "\u9EC4\u8272\u892A\u53BB", { d: 10 }, "water");
    A("Ce S", "Ce3 Ce3 *S", "2Ce\u2074\u207A+S\xB2\u207B \u2192 2Ce\xB3\u207A+S\u2193", "\u6DE1\u9EC4\u8272\u6D51\u6D4A", { d: 10 });
    A("Ce H2O2", "Ce3 Ce3 ^O\u2082 H H", "2Ce\u2074\u207A+H\u2082O\u2082 \u2192 2Ce\xB3\u207A+O\u2082\u2191+2H\u207A", "H\u2082O\u2082 \u8FD9\u6B21\u5F53\u8FD8\u539F\u5242", { d: 11 }, "bubble");
    A("Ce Br", "Ce3 Ce3 Br2", "2Ce\u2074\u207A+2Br\u207B \u2192 2Ce\xB3\u207A+Br\u2082", "\u6EB6\u6DB2\u53D8\u6A59\u8272", { d: 11 }, "fire");
    A("Ce ^SO\u2082", "Ce3 Ce3 SO4 H H H H", "2Ce\u2074\u207A+SO\u2082+2H\u2082O \u2192 2Ce\xB3\u207A+SO\u2084\xB2\u207B+4H\u207A", "\u9EC4\u8272\u892A\u53BB", { d: 10 }, "water");
    A("Ce cHCl", "Ce3 Ce3 ^Cl\u2082", "2Ce\u2074\u207A+2Cl\u207B \u2192 2Ce\xB3\u207A+Cl\u2082\u2191", "\u9EC4\u7EFF\u8272\u6C14\u4F53", { d: 10, p: 2 }, "gas");
    A("MnO4 S H H", "Mn2 *S", "2MnO\u2084\u207B+5S\xB2\u207B+16H\u207A \u2192 2Mn\xB2\u207A+5S\u2193+8H\u2082O", "\u7D2B\u8272\u892A\u53BB\uFF0C\u51FA\u73B0\u6D51\u6D4A", { d: 13 });
    A("MnO4 ^H\u2082S H H", "Mn2 *S", "2MnO\u2084\u207B+5H\u2082S+6H\u207A \u2192 2Mn\xB2\u207A+5S\u2193+8H\u2082O", "\u7D2B\u8272\u892A\u53BB\uFF0C\u51FA\u73B0\u6D51\u6D4A", { d: 13 });
    A("MnO4 Br H H", "Mn2 Br2", "2MnO\u2084\u207B+10Br\u207B+16H\u207A \u2192 2Mn\xB2\u207A+5Br\u2082+8H\u2082O", "\u7D2B\u7EA2\u53D8\u6A59", { d: 13 }, "fire");
    A("MnO4 HSO3 H H", "Mn2 SO4", "2MnO\u2084\u207B+5HSO\u2083\u207B+H\u207A \u2192 2Mn\xB2\u207A+5SO\u2084\xB2\u207B+3H\u2082O", "\u7D2B\u8272\u892A\u53BB", { d: 12 }, "water");
    for (const [m, mn] of [["Mg", "Mg"], ["Al", "Al"]]) {
      const two = m == "Mg";
      for (const [k, x, nm] of [["Ni", "Ni", "\u954D"], ["Co", "Co", "\u94B4"], ["Hg", "Hg", "\u6C5E"]]) A("*" + m + " " + k, m + " *" + x, two ? `Mg+${C[k][0]} \u2192 Mg\xB2\u207A+${x}` : `2Al+3${C[k][0]} \u2192 2Al\xB3\u207A+3${x}`, "\u6790\u51FA" + nm, { d: 9 }, "flash");
    }
    A("*Fe Co", "Fe2 *Co", "Fe+Co\xB2\u207A \u2192 Fe\xB2\u207A+Co", "\u94C1\u8868\u9762\u6790\u51FA\u94B4", { d: 8 }, "flash");
    A("*Ni H H", "Ni ^H\u2082", "Ni+2H\u207A \u2192 Ni\xB2\u207A+H\u2082\u2191", "\u7F13\u6162\u5192\u6CE1", { d: 6 }, "bubble");
    A("*Co H H", "Co ^H\u2082", "Co+2H\u207A \u2192 Co\xB2\u207A+H\u2082\u2191", "\u7F13\u6162\u5192\u6CE1", { d: 6 }, "bubble");
    A("*Zn AuCl4", "Zn *Au", "3Zn+2[AuCl\u2084]\u207B \u2192 3Zn\xB2\u207A+2Au+8Cl\u207B", "\u91D1\u53C8\u88AB\u7F6E\u6362\u51FA\u6765\u4E86", { h: 8, s: 6 }, "flash");
    A("*Fe AuCl4", "Fe2 *Au", "3Fe+2[AuCl\u2084]\u207B \u2192 3Fe\xB2\u207A+2Au+8Cl\u207B", "\u91D1\u53C8\u88AB\u7F6E\u6362\u51FA\u6765\u4E86", { h: 8, s: 6 }, "flash");
    A("*Cu AuCl4", "Cu *Au", "3Cu+2[AuCl\u2084]\u207B \u2192 3Cu\xB2\u207A+2Au+8Cl\u207B", "\u91D1\u53C8\u88AB\u7F6E\u6362\u51FA\u6765\u4E86", { h: 8, s: 6 }, "flash");
    A("*Au ^Cl\u2082", "AuCl4", "2Au+3Cl\u2082+2Cl\u207B \u2192 2[AuCl\u2084]\u207B", "\u52A0\u70ED\u65F6\u6C2F\u6C14\u4E5F\u80FD\u54AC\u52A8\u9EC4\u91D1", { d: 14 }, "fire", "HT");
    A("*Cs H", "Csi ^H\u2082", "2Cs+2H\u207A \u2192 2Cs\u207A+H\u2082\u2191", "\u94EF\u9047\u9178\u66F4\u731B\u70C8", { d: 16 }, "boom");
    for (const [k, nm] of [["Ni", "\u954D"], ["Co", "\u94B4"], ["Hg", "\u6C5E"]]) A(k + " Cl", "*" + k + " ^Cl\u2082", `${C[k][0]}+2Cl\u207B \u2014\u26A1\u2192 ${k}+Cl\u2082\u2191`, "\u9634\u6781\u6790\u51FA" + nm + "\uFF0C\u9633\u6781\u5192\u9EC4\u7EFF\u8272\u6C14\u4F53", { d: 9 }, "elec", "EL");
    const add = RX.splice(m0);
    RX.unshift(...add);
    R("MnO4 SO3", "", "*MnO\u2082 SO4 OH", "2MnO\u2084\u207B+3SO\u2083\xB2\u207B+H\u2082O \u2192 2MnO\u2082\u2193+3SO\u2084\xB2\u207B+2OH\u207B", { d: 10 }, "crystal", "\u4E2D\u6027\u6761\u4EF6\u4E0B\u751F\u6210\u68D5\u9ED1\u8272\u6C89\u6DC0");
    RX.at(-1).heat = 0;
    const D = (p, back, need, eq, see = "\u9178\u6EB6\u89E3\u6C89\u6DC0") => {
      R("*" + p + " " + Array(need).fill("H").join(" "), "", back, eq, { d: 6 }, "bubble", see);
      RX.at(-1).heat = 0;
    };
    D("Sr\u2083(PO\u2084)\u2082", "Sr Sr Sr", 4, "Sr\u2083(PO\u2084)\u2082+4H\u207A \u2192 3Sr\xB2\u207A+2H\u2082PO\u2084\u207B");
    D("SrSO\u2083", "Sr ^SO\u2082", 2, "SrSO\u2083+2H\u207A \u2192 Sr\xB2\u207A+SO\u2082\u2191+H\u2082O");
    D("MnSO\u2083", "Mn2 ^SO\u2082", 2, "MnSO\u2083+2H\u207A \u2192 Mn\xB2\u207A+SO\u2082\u2191+H\u2082O");
    D("SrSiO\u2083", "Sr *H\u2082SiO\u2083", 2, "SrSiO\u2083+2H\u207A \u2192 Sr\xB2\u207A+H\u2082SiO\u2083\u2193");
    D("MnSiO\u2083", "Mn2 *H\u2082SiO\u2083", 2, "MnSiO\u2083+2H\u207A \u2192 Mn\xB2\u207A+H\u2082SiO\u2083\u2193");
    D("CoSiO\u2083", "Co *H\u2082SiO\u2083", 2, "CoSiO\u2083+2H\u207A \u2192 Co\xB2\u207A+H\u2082SiO\u2083\u2193");
    D("NiSiO\u2083", "Ni *H\u2082SiO\u2083", 2, "NiSiO\u2083+2H\u207A \u2192 Ni\xB2\u207A+H\u2082SiO\u2083\u2193");
    D("Mn\u2083(PO\u2084)\u2082", "Mn2 Mn2 Mn2", 4, "Mn\u2083(PO\u2084)\u2082+4H\u207A \u2192 3Mn\xB2\u207A+2H\u2082PO\u2084\u207B");
    D("Co\u2083(PO\u2084)\u2082", "Co Co Co", 4, "Co\u2083(PO\u2084)\u2082+4H\u207A \u2192 3Co\xB2\u207A+2H\u2082PO\u2084\u207B");
    D("Ni\u2083(PO\u2084)\u2082", "Ni Ni Ni", 4, "Ni\u2083(PO\u2084)\u2082+4H\u207A \u2192 3Ni\xB2\u207A+2H\u2082PO\u2084\u207B");
    D("Ce(OH)\u2083", "Ce3", 3, "Ce(OH)\u2083+3H\u207A \u2192 Ce\xB3\u207A+3H\u2082O");
    D("SrCrO\u2084", "Sr Cr2O7", 2, "2SrCrO\u2084+2H\u207A \u2192 2Sr\xB2\u207A+Cr\u2082O\u2087\xB2\u207B+H\u2082O", "\u9EC4\u8272\u6C89\u6DC0\u6EB6\u89E3\u6210\u6A59\u8272");
    D("RaCrO\u2084", "Ra Cr2O7", 2, "2RaCrO\u2084+2H\u207A \u2192 2Ra\xB2\u207A+Cr\u2082O\u2087\xB2\u207B+H\u2082O", "\u6C89\u6DC0\u88AB\u9178\u6EB6\u5F00\uFF0C\u8F90\u5C04\u56DE\u6765\u4E86");
  })();
  Object.assign(C, { RT: ["25\u2103", "\u5BA4\u6E29", 120, "\u6761\u4EF6"], PU: ["P\u2191", "\u52A0\u538B", 5, "\u6761\u4EF6"], PD: ["P\u2193", "\u51CF\u538B", 195, "\u6761\u4EF6"] });
  CONDS.push("RT", "PU", "PD");
  const PNAME = { "-1": "\u51CF\u538B", 0: "\u5E38\u538B", 1: "\u52A0\u538B", 2: "\u9AD8\u538B" };
  (() => {
    const A = (n, c, g, eq, see, e, fx = "gas", minT) => {
      R(n, c, g, eq, e, fx, see);
      const r = RX.at(-1);
      r.heat = 0;
      r.minT = minT;
    };
    A("^N\u2082 ^H\u2082", "PU", "^NH\u2083 ^NH\u2083", "N\u2082+3H\u2082 \u21CC 2NH\u2083", "\u9AD8\u6E29\u3001\u9AD8\u538B\u3001\u50AC\u5316\u5242\uFF1A\u5408\u6210\u6C28", { d: 14 }, "boom", 1);
    A("^SO\u2082 ^O\u2082", "PU", "^SO\u2083 ^SO\u2083", "2SO\u2082+O\u2082 \u21CC 2SO\u2083", "\u52A0\u70ED\u52A0\u538B\uFF0C\u5E73\u8861\u53F3\u79FB", { d: 11 }, "fire", 1);
    C.H2CO3 = ["H\u2082CO\u2083", "\u78B3\u9178", 175, "\u4EA7\u7269"];
    A("^CO\u2082", "PU", "H2CO3", "CO\u2082+H\u2082O \u21CC H\u2082CO\u2083", "\u52A0\u538B\u8BA9\u4E8C\u6C27\u5316\u78B3\u6EB6\u8FDB\u6C34\u91CC\uFF1A\u6C7D\u6C34", { h: 7 }, "bubble");
    A("^NH\u2083", "PU", "NH3w", "NH\u2083+H\u2082O \u21CC NH\u2083\xB7H\u2082O", "\u52A0\u538B\uFF0C\u6C28\u6C14\u6EB6\u56DE\u6C34\u4E2D", { s: 7 }, "water");
    A("NH3w", "PD", "^NH\u2083", "NH\u2083\xB7H\u2082O \u21CC NH\u2083+H\u2082O", "\u51CF\u538B\uFF0C\u6C28\u6C14\u8DD1\u51FA\u6765", { p: 4 });
    A("H2CO3", "PD", "^CO\u2082", "H\u2082CO\u2083 \u21CC CO\u2082+H\u2082O", "\u5F00\u76D6\u7684\u6C7D\u6C34\uFF1A\u6C14\u6CE1\u6D8C\u51FA", { d: 8 }, "bubble");
    A("^SO\u2083", "PD", "^SO\u2082 ^O\u2082", "2SO\u2083 \u21CC 2SO\u2082+O\u2082", "\u51CF\u538B\uFF0C\u5E73\u8861\u5411\u6C14\u4F53\u53D8\u591A\u7684\u65B9\u5411\u79FB\u52A8", { d: 8 });
  })();
  function pressCard(k, f, excess2, steps) {
    if (k == "RT") {
      if (f.t) {
        const cold = f.t < 0;
        f.t = 0;
        steps.push({ eq: "T \u2192 25\u2103", e: { s: 6 }, fx: cold ? "water" : "ice", see: cold ? "\u56DE\u6E29\u5230\u5BA4\u6E29" : "\u51B7\u5374\u5230\u5BA4\u6E29" });
      }
      react(f, "", excess2, steps);
      return;
    }
    const up = k == "PU", was = f.p || 0;
    f.p = Math.max(-1, Math.min(2, was + (up ? 1 : -1)));
    const from = up ? "NO\u2082" : "N\u2082O\u2084", to = up ? "N\u2082O\u2084" : "NO\u2082";
    if (f.p != was && f.gas.includes(from)) {
      f.gas = f.gas.map((x) => x == from ? to : x);
      steps.push(up ? { eq: "2NO\u2082 \u21CC N\u2082O\u2084", e: { s: 8 }, fx: "gas", see: "\u52A0\u538B\u5411\u6C14\u4F53\u53D8\u5C11\u7684\u65B9\u5411\u79FB\u52A8\uFF0C\u989C\u8272\u5148\u6DF1\u540E\u6D45" } : { eq: "N\u2082O\u2084 \u21CC 2NO\u2082", e: { d: 7 }, fx: "gas", see: "\u51CF\u538B\u5411\u6C14\u4F53\u53D8\u591A\u7684\u65B9\u5411\u79FB\u52A8" });
    }
    react(f, k, excess2, steps);
  }
  POOL.push("PU", "PD", "RT");
  {
    const t = (k) => CARD[k] || k, add = (n, g, eq, see, fx, c = "") => R(n.split(" ").map(t).join(" "), c, g, eq, { d: 6 }, fx, see);
    RAREPPT["PbBr\u2082"] = "#f4f2e8";
    add("Pb Br Br", "*PbBr\u2082", "Pb\xB2\u207A+2Br\u207B \u2192 PbBr\u2082\u2193", "\u767D\u8272\u6C89\u6DC0", "crystal");
    add("Fe2 Fe2 Br2", "Fe Fe Br Br", "2Fe\xB2\u207A+Br\u2082 \u2192 2Fe\xB3\u207A+2Br\u207B", "\u6A59\u8272\u892A\u53BB\uFF0C\u6EB6\u6DB2\u53D8\u9EC4", "water");
    add("MnO4 NO2i H", "Mn2 NO3", "2MnO\u2084\u207B+5NO\u2082\u207B+6H\u207A \u2192 2Mn\xB2\u207A+5NO\u2083\u207B+3H\u2082O", "\u7D2B\u8272\u892A\u53BB", "water");
    add("MnO2 H2O2", "*MnO\u2082 ^O\u2082", "2H\u2082O\u2082 \u2014MnO\u2082\u2192 2H\u2082O+O\u2082\u2191", "\u5267\u70C8\u5192\u6CE1", "bubble");
    add("Zn OH OH", "ZnO2 ^H\u2082", "Zn+2OH\u207B \u2192 ZnO\u2082\xB2\u207B+H\u2082\u2191", "\u950C\u7C92\u6EB6\u89E3\uFF0C\u5192\u6C14\u6CE1", "bubble");
  }
  {
    const rev = (n, g, eq, see, fx, c = "") => (R(n.split(" ").map((k) => CARD[k] || k).join(" "), c, g, eq, { d: 6 }, fx, see), RX.at(-1).rv = eq.includes("Cl\u2082") ? "cl" : eq.includes("Ba") ? "ba" : void 0);
    rev("^Cl\u2082", "H Cl HClO", "Cl\u2082+H\u2082O \u21CC H\u207A+Cl\u207B+HClO", "\u51B7\u6C34\u91CC\u6C2F\u6C14\u90E8\u5206\u6EB6\u89E3\uFF0C\u9EC4\u7EFF\u8272\u53D8\u6D45", "water", "ICE");
    rev("H Cl HClO", "^Cl\u2082", "H\u207A+Cl\u207B+HClO \u21CC Cl\u2082\u2191+H\u2082O", "\u9178\u5316\u540E\u5E73\u8861\u5DE6\u79FB\uFF0C\u5192\u51FA\u9EC4\u7EFF\u8272\u6C14\u4F53", "gas");
    rev("^NH\u2083", "^N\u2082 ^H\u2082", "2NH\u2083 \u21CC N\u2082+3H\u2082", "\u9AD8\u6E29\u4E0B\u6C28\u5206\u89E3", "gas", "HI");
    rev("^SO\u2083", "^SO\u2082 ^O\u2082", "2SO\u2083 \u21CC 2SO\u2082+O\u2082", "\u9AD8\u6E29\u5411\u5438\u70ED\u65B9\u5411\u79FB\u52A8", "gas", "HI");
    rev("*BaSO\u2084 CO3 CO3", "*BaCO\u2083 SO4", "BaSO\u2084+CO\u2083\xB2\u207B \u21CC BaCO\u2083+SO\u2084\xB2\u207B", "\u6D53\u78B3\u9178\u6839\u8BA9\u6C89\u6DC0\u8F6C\u5316", "crystal");
    rev("*BaCO\u2083 SO4", "*BaSO\u2084 CO3", "BaCO\u2083+SO\u2084\xB2\u207B \u21CC BaSO\u2084+CO\u2083\xB2\u207B", "\u8F6C\u5316\u6210\u66F4\u96BE\u6EB6\u7684\u6C89\u6DC0", "crystal");
    rev("FeSCN OH OH OH", "*Fe(OH)\u2083 SCN SCN SCN", "Fe(SCN)\u2083+3OH\u207B \u21CC Fe(OH)\u2083\u2193+3SCN\u207B", "\u8840\u7EA2\u8272\u892A\u53BB\uFF0C\u51FA\u73B0\u7EA2\u8910\u8272\u6C89\u6DC0", "crystal");
  }
  {
    const k = (x) => CARD[x] || x, dis = (n, g, eq, see) => R(n.split(" ").map(k).join(" "), "", g, eq, { d: 6 }, "water", see);
    dis("*AgCl NH3w NH3w", "AgNH3 Cl", "AgCl+2NH\u2083\xB7H\u2082O \u2192 [Ag(NH\u2083)\u2082]\u207A+Cl\u207B+2H\u2082O", "\u767D\u8272\u6C89\u6DC0\u6EB6\u89E3");
    dis("*Cu(OH)\u2082 NH3w NH3w NH3w NH3w", "CuNH3 OH OH", "Cu(OH)\u2082+4NH\u2083\xB7H\u2082O \u2192 [Cu(NH\u2083)\u2084]\xB2\u207A+2OH\u207B+4H\u2082O", "\u84DD\u8272\u6C89\u6DC0\u6EB6\u89E3\uFF0C\u6EB6\u6DB2\u53D8\u6DF1\u84DD");
    dis("*Mg(OH)\u2082 NH4 NH4", "Mg NH3w NH3w", "Mg(OH)\u2082+2NH\u2084\u207A \u2192 Mg\xB2\u207A+2NH\u2083\xB7H\u2082O", "\u767D\u8272\u6C89\u6DC0\u6EB6\u89E3");
    dis("*H\u2082SiO\u2083 OH OH", "SiO3", "H\u2082SiO\u2083+2OH\u207B \u2192 SiO\u2083\xB2\u207B+2H\u2082O", "\u80F6\u72B6\u6C89\u6DC0\u6EB6\u89E3");
  }
  const EQS = [
    { eq: "BaSO\u2084(s) \u21CC Ba\xB2\u207A+SO\u2084\xB2\u207B", has: ["BaSO\u2084"], dh: 1, R: ["Ba", "SO4"] },
    { eq: "AgCl(s) \u21CC Ag\u207A+Cl\u207B", has: ["AgCl"], dh: 1, R: ["Ag", "Cl"] },
    { eq: "CaCO\u2083(s) \u21CC Ca\xB2\u207A+CO\u2083\xB2\u207B", has: ["CaCO\u2083"], dh: -1, L: ["H"], R: ["Ca", "CO3"] },
    { eq: "Mg(OH)\u2082(s) \u21CC Mg\xB2\u207A+2OH\u207B", has: ["Mg(OH)\u2082"], dh: 1, L: ["H", "NH4"], R: ["Mg", "OH"] },
    { eq: "N\u2082O\u2084 \u21CC 2NO\u2082", has: ["N\u2082O\u2084", "NO\u2082"], dh: 1, dn: 1 },
    { eq: "N\u2082+3H\u2082 \u21CC 2NH\u2083", has: ["NH\u2083"], dh: -1, dn: -2 },
    { eq: "2SO\u2082+O\u2082 \u21CC 2SO\u2083", has: ["SO\u2083"], dh: -1, dn: -1 },
    { eq: "Fe\xB3\u207A+3SCN\u207B \u21CC Fe(SCN)\u2083", has: ["FeSCN"], dh: -1, L: ["Fe", "SCN"] },
    { eq: "Cu\xB2\u207A+4Cl\u207B \u21CC [CuCl\u2084]\xB2\u207B", has: ["CuCl4"], dh: 1, L: ["Cl", "Cu"] },
    { eq: "Co\xB2\u207A+4Cl\u207B \u21CC [CoCl\u2084]\xB2\u207B", has: ["CoCl4"], dh: 1, L: ["Cl", "Co"] },
    { eq: "Cr\u2082O\u2087\xB2\u207B+H\u2082O \u21CC 2CrO\u2084\xB2\u207B+2H\u207A", has: ["Cr2O7", "CrO4"], dh: 1, L: ["OH"], R: ["H"] },
    { eq: "CO\u2082+H\u2082O \u21CC H\u2082CO\u2083", has: ["H2CO3"], dh: -1, dn: -1 },
    { eq: "NH\u2083+H\u2082O \u21CC NH\u2083\xB7H\u2082O", has: ["NH3w"], dh: -1, dn: -1 }
  ];
  const inBottle = (k) => flask.ions.includes(k) || flask.gas.includes(k) || flask.ppt.includes(k);
  const eqNow = () => EQS.filter((e) => e.has.some(inBottle));
  function eqPos(e) {
    let p = 50;
    const why = [];
    const push = (d, w2) => {
      if (d) {
        p += d;
        why.push(w2 + (d > 0 ? "\uFF0C\u53F3\u79FB" : "\uFF0C\u5DE6\u79FB"));
      }
    };
    push(e.dh * 15 * flask.t, flask.t > 0 ? "\u5347\u6E29" : "\u964D\u6E29");
    push(-(e.dn || 0) * 10 * Math.sign(flask.p || 0), flask.p > 0 ? "\u52A0\u538B" : "\u51CF\u538B");
    for (const k of e.L || []) if (inBottle(k)) push(15, (SPEC[k] || (C[k] || [k])[0]) + (k == "OH" && (e.R || []).includes("H") ? " \u6D88\u8017 H\u207A" : k == "H" || k == "NH4" ? " \u6D88\u8017\u751F\u6210\u7269" : " \u589E\u591A"));
    for (const k of e.R || []) if (inBottle(k)) push(-15, (SPEC[k] || (C[k] || [k])[0]) + " \u589E\u591A");
    return [Math.max(5, Math.min(95, p)), why];
  }
  function openEq() {
    const o = document.createElement("div");
    o.className = "help sheet";
    o.innerHTML = `<div class="help-in"><h1 class="small">\u5316\u5B66\u5E73\u8861</h1><p>\u53EF\u9006\u53CD\u5E94\u4E0D\u4F1A\u8FDB\u884C\u5230\u5E95\uFF0C\u6B63\u53CD\u5E94\u548C\u9006\u53CD\u5E94\u540C\u65F6\u8FDB\u884C\u3002\u6E29\u5EA6\u3001\u538B\u5F3A\u3001\u6D53\u5EA6\u6539\u53D8\u65F6\uFF0C\u5E73\u8861\u5411\u524A\u5F31\u8FD9\u4E2A\u6539\u53D8\u7684\u65B9\u5411\u79FB\u52A8\u3002</p>${eqNow().map((e) => {
      const [p, why] = eqPos(e);
      return `<div class="hs" style="padding:10px 14px"><p class="formula">${e.eq}</p><div class="eqbar"><u style="width:${p}%"></u></div><p>\u504F\u5411\u751F\u6210\u7269\u7EA6 ${p}%\uFF08\u793A\u610F\uFF09<br>${why.join("\uFF1B") || "\u5F53\u524D\u6761\u4EF6\u4E0B\u4FDD\u6301\u5E73\u8861"}</p><p>\u6B63\u5411${e.dh > 0 ? "\u5438\u70ED" : "\u653E\u70ED"}${e.dn ? "\uFF0C\u6C14\u4F53\u5206\u5B50\u6570" + (e.dn > 0 ? "\u589E\u52A0" : "\u51CF\u5C11") : ""}</p></div>`;
    }).join("")}<button class="btn go big">\u5173\u95ED</button></div>`;
    o.querySelector("button").onclick = () => o.remove();
    document.body.append(o);
  }
  const FIX = { F: -1, Li: 1, Na: 1, K: 1, Rb: 1, Cs: 1, Mg: 2, Ca: 2, Ba: 2, Sr: 2, Zn: 2, Al: 3, Ag: 1, H: 1, O: -2 };
  function oxParse(s) {
    const st = [{}], re = /([A-Z][a-z]?)(\d*)|([(\[])|([)\]])(\d*)/g;
    let x;
    while (x = re.exec(s)) {
      const t = st[st.length - 1];
      if (x[1]) t[x[1]] = (t[x[1]] || 0) + (+x[2] || 1);
      else if (x[3]) st.push({});
      else if (st.length > 1) {
        const g = st.pop(), u = st[st.length - 1];
        for (const k in g) u[k] = (u[k] || 0) + g[k] * (+x[5] || 1);
      }
    }
    return st[0];
  }
  function states(side) {
    const out = {}, put = (k, o, n) => {
      for (let i = 0; i < Math.round(n); i++) (out[k] = out[k] || []).push(o);
    };
    for (let p of side.split(/(?<![⁺⁻])\+|(?<=[⁺⁻])\+/)) {
      p = p.trim().replace(/[₀-₉]/g, (c) => "\u2080\u2081\u2082\u2083\u2084\u2085\u2086\u2087\u2088\u2089".indexOf(c)).replace(/\((浓|稀|c|aq|s)\)|[↑↓]/g, "");
      let n = +(p.match(/^\d+/) || [1])[0];
      p = p.replace(/^\d+/, "");
      let q = 0;
      const ch = p.match(/([²³⁴]?)([⁺⁻])$/);
      if (ch) {
        q = ({ "\xB2": 2, "\xB3": 3, "\u2074": 4 }[ch[1]] || 1) * (ch[2] == "\u207A" ? 1 : -1);
        p = p.slice(0, -ch[0].length);
      }
      const m = {};
      for (const part of p.split("\xB7")) {
        const k = +(part.match(/^\d+/) || [1])[0], a = oxParse(part.replace(/^\d+/, ""));
        for (const e in a) m[e] = (m[e] || 0) + a[e] * k;
      }
      const els = Object.keys(m);
      if (!els.length) continue;
      if (els.length == 1) {
        put(els[0], q / m[els[0]], m[els[0]] * n);
        continue;
      }
      const ox = {};
      for (const e of els) if (e in FIX) ox[e] = FIX[e];
      if (/^(H2O2|Na2O2|BaO2)$/.test(p)) ox.O = -1;
      if (m.O) {
        if (/SO4/.test(p)) ox.S = 6;
        else if (/SO3/.test(p)) ox.S = 4;
        if (/NO3/.test(p)) ox.N = 5;
        if (/CO3/.test(p)) ox.C = 4;
        if (/PO4/.test(p)) ox.P = 5;
      } else for (const e of ["Cl", "Br", "I", "S"]) if (m[e]) ox[e] = e == "S" ? -2 : -1;
      if (/NH4/.test(p)) ox.N = -3;
      const rest = els.filter((e) => !(e in ox));
      if (rest.length == 1) ox[rest[0]] = (q - els.reduce((t, e) => t + (e in ox ? ox[e] * m[e] : 0), 0)) / m[rest[0]];
      for (const e of els) if (e in ox) put(e, ox[e], m[e] * n);
    }
    return out;
  }
  function electrons(eq) {
    const [l, r] = (eq || "").split("\u2014")[0].split(/→|⇌/);
    if (!r) return 0;
    const a = states(l), b = states(r);
    let t = 0;
    for (const k in a) {
      if (!b[k]) continue;
      const x = [...a[k]], y = [];
      for (const v of b[k]) {
        const i = x.indexOf(v);
        if (i < 0) y.push(v);
        else x.splice(i, 1);
      }
      x.sort((i, j) => i - j);
      y.sort((i, j) => i - j);
      x.forEach((v, i) => {
        if (y[i] > v) t += y[i] - v;
      });
    }
    return Math.round(t);
  }
  function fixed(st) {
    const e = { ...st.e }, eq = (st.eq || "").split("\u2014")[0], z = electrons(st.eq), out = eq.split(/→|⇌/)[1] || "";
    const [bn, b] = st.fx == "boom" || st.fx == "thermite" ? ["\u7206\u70B8", 8] : st.fx == "fire" ? ["\u71C3\u70E7", 8] : z ? ["\u6C27\u5316\u8FD8\u539F(\u7535\u5B50" + z + ")", 4 + Math.min(6, z)] : ["\u975E\u6C27\u5316\u8FD8\u539F", 4];
    const [pn, p] = out.includes("\u2191") ? ["\u6C14\u4F53", 1.3] : out.includes("\u2193") ? ["\u6C89\u6DC0", 1.2] : /△|Δ|蒸/.test(st.eq + (st.see || "")) ? ["\u84B8\u53D1\u53D7\u70ED", 1.1] : ["\u65E0", 1];
    const [yn, y] = /(Li|Na|K(?!r)|Rb|Cs)(?![a-z])/.test(eq) ? ["\u78B1\u91D1\u5C5E", 1.15] : /(Ra|Th|Po|U)(?![a-z])/.test(eq) ? ["\u653E\u5C04\u6027", 1.5] : /(Pb|Hg|Ag|Ba|Cu)/.test(eq) ? ["\u91CD\u91D1\u5C5E", 1.2] : ["\u666E\u901A", 1];
    const v = Math.min(14, Math.round(b * p * y));
    for (const k of ["d", "s", "h"]) if (e[k]) e[k] = v;
    Object.defineProperty(e, "how", { value: e.d || e.s || e.h ? `${bn}${b} \xD7 ${pn}${p} \xD7 ${yn}${y} = ${v}` : "" });
    return e;
  }
  const RULES = [
    { n: "\u9178\u96FE", d: "\u6BCF\u56DE\u5408\u5F00\u59CB\uFF0C\u74F6\u91CC\u6EF4\u5165\u4E00\u4E2A H\u207A" },
    { n: "\u51DD\u56FA", d: "\u6C89\u6DC0\u4E0D\u4F1A\u6D88\u5931\uFF1A\u9178\u6EB6\u3001\u8FC7\u6EE4\u90FD\u65E0\u6548\u3002\u751F\u6210\u6C89\u6DC0\u7684\u4E00\u65B9\u83B7\u5F97 4 \u62A4\u76FE" },
    { n: "\u5BC6\u95ED", d: "\u6C14\u4F53\u4E0D\u4F1A\u9038\u51FA\uFF0C\u74F6\u5B50\u66F4\u5BB9\u6613\u70B8" },
    { n: "\u78B1\u96FE", d: "\u6BCF\u56DE\u5408\u5F00\u59CB\uFF0C\u74F6\u91CC\u6EF4\u5165\u4E00\u4E2A OH\u207B" },
    { n: "\u7194\u7089", d: "\u74F6\u5B50\u59CB\u7EC8\u6E29\u70ED\u4EE5\u4E0A\uFF0C\u6C14\u4F53\u53CD\u5E94\u4F24\u5BB3 +3" },
    { n: "\u8FF7\u96FE", d: "\u6BCF 3 \u56DE\u5408\uFF0C\u74F6\u91CC\u4E00\u79CD\u79BB\u5B50\u53D8\u6210\u672A\u77E5\u7269\uFF0C\u770B\u73B0\u8C61\u731C" }
  ];
  const BOOM = 12;
  let rule = 0, risk = 0, fogK = null, LOCK = false;
  const ruleIs = (n) => RULES[rule].n == n;
  const isPpt = (p) => !/^(Au|Cs|Hg|Co|Ni|Na|Mg|Al|Fe|Cu|Zn|Ag|Pb|C|Si|S|钝化.*|[A-Z][a-z]?[₂₃]?O[₂₃₄]?)$/.test(p);
  const riskGain = (f, steps) => Math.round((8 * f.gas.length + (gear.cool ? 0 : 10 * Math.max(0, f.t - (ruleIs("\u7194\u7089") ? 1 : 0))) + 10 * Math.max(0, f.p || 0) + 5 * steps.length) * gear.k * 0.75) || -8;
  const riskAfter = (f, steps) => Math.max(0, Math.min(100, risk + riskGain(f, steps)));
  const holdHeat = () => {
    if (ruleIs("\u7194\u7089") && flask.t < 1) flask.t = 1;
  };
  function arenaStart() {
    rule = cfg.mode == "story" ? cfg.i : Math.random() * RULES.length | 0;
    risk = 0;
    fogK = null;
    LOCK = ruleIs("\u51DD\u56FA");
  }
  function arenaRound() {
    if (ruleIs("\u9178\u96FE") || ruleIs("\u78B1\u96FE")) {
      const k = ruleIs("\u9178\u96FE") ? "H" : "OH";
      if (flask.ions.filter((x) => x == k).length < 3) {
        const o = resolve(k, flask);
        flask = clone(o);
        holdHeat();
        record("\u573A\u5730", RULES[rule].n + "\uFF1A\u6EF4\u5165 " + C[k][0], o.steps.map((s) => ({ eq: s.eq, see: s.see, eff: "" })), "");
        $("msg").textContent = RULES[rule].n + "\uFF1A\u6EF4\u5165 " + C[k][0];
      }
    }
    if (ruleIs("\u8FF7\u96FE") && round % 3 == 1) {
      const hide = ["H", "OH", "Cl", "SO4", "CO3", "Ba", "Ag", "Cu", "Ca", "NH4", "I", "SCN"];
      let c = hide.filter((k) => flask.ions.includes(k));
      if (!c.length) {
        c = hide.filter((k) => !resolve(k, flask).steps.length);
        if (c.length) {
          const k = c[Math.random() * c.length | 0];
          flask.ions.push(k);
          c = [k];
        }
      }
      fogK = c[Math.random() * c.length | 0] || null;
      if (fogK) $("msg").textContent = "\u8FF7\u96FE\uFF1A\u74F6\u91CC\u6709\u4E00\u79CD\u4E1C\u897F\u770B\u4E0D\u6E05\u4E86";
    }
    showFlask();
  }
  let calm = 0;
  async function addRisk(w2, el, steps) {
    risk = Math.max(0, riskAfter(flask, steps) - calm);
    calm = 0;
    showFlask();
    if (risk < 100) return;
    const who = w2 == me ? "\u4F60" : cfg.name;
    await wait(500);
    if (S) S.shatter();
    sfx("boom");
    risk = 0;
    fogK = null;
    flask = empty();
    holdHeat();
    gasMark = [];
    banner("\u70B8\u74F6\uFF01", who + " \u53D7\u5230 " + BOOM + " \u70B9\u4F24\u5BB3\uFF0C\u74F6\u5B50\u6E05\u7A7A", "#ff7a40", 2e3);
    sfx("boom");
    burst("boom", ...pot3(), 1.6);
    flash("boom");
    if (S) S.fx("boom");
    document.body.classList.remove("shake");
    document.body.offsetWidth;
    document.body.classList.add("shake");
    hurt(w2, el, BOOM);
    record(who, "\u70B8\u74F6", [], "\u4E0D\u7A33\u5B9A\u5EA6\u6EE1\u4E86\uFF0C\u53D7\u5230 " + BOOM + " \u70B9\u4F24\u5BB3");
    showFlask();
    render();
    await wait(1500);
    const rest = GEARS.filter((g) => g !== gear);
    setGear(rest[Math.random() * rest.length | 0]);
    showFlask();
    await wait(800);
  }
  const GEARS = [
    { n: "\u9525\u5F62\u74F6", t: "\u6807\u51C6\u4EEA\u5668\uFF0C\u6CA1\u6709\u4EFB\u4F55\u52A0\u6210\u6216\u60E9\u7F5A", k: 1, p: [[0, -1.62], [1.48, -1.62], [1.62, -1.42], [0.48, 0.65], [0.48, 1.45], [0.64, 1.56]] },
    { n: "\u70E7\u676F", t: "\u655E\u53E3\uFF1A\u4E0D\u7A33\u5B9A\u5EA6\u6DA8\u5F97\u6162\u4E09\u6210\uFF1B\u6BCF\u56DE\u5408\u7ED3\u675F\u65F6\u6C14\u4F53\u5168\u90E8\u8DD1\u6389\uFF08\u201C\u5BC6\u95ED\u201D\u573A\u5730\u9664\u5916\uFF09", k: 0.7, open: 1, p: [[0, -1.62], [1.3, -1.62], [1.38, -1.5], [1.38, 0.95], [1.52, 1.08]] },
    { n: "\u8BD5\u7BA1", t: "\u7EC6\u957F\uFF1A\u6BCF\u4E2A\u4F24\u5BB3\u53CD\u5E94 +3\uFF1B\u4E0D\u7A33\u5B9A\u5EA6\u6DA8\u5F97\u5FEB\u56DB\u6210\uFF0C\u66F4\u5BB9\u6613\u70B8", k: 1.4, d: () => 3, p: [[0, -1.62], [0.38, -1.55], [0.62, -1.34], [0.68, -1.05], [0.68, 1.45], [0.8, 1.56]] },
    { n: "\u5706\u5E95\u70E7\u74F6", t: "\u74F6\u6E29\u9AD8\u4E8E\u5BA4\u6E29\u65F6\uFF0C\u6BCF\u4E2A\u4F24\u5BB3\u53CD\u5E94 +4", k: 1, d: (f) => f.t > 0 ? 4 : 0, p: [[0, -1.62], [0.6, -1.55], [1.1, -1.3], [1.38, -0.75], [1.3, -0.2], [0.9, 0.25], [0.4, 0.55], [0.4, 1.45], [0.56, 1.56]] },
    { n: "\u5769\u57DA", t: "\u8010\u9AD8\u6E29\uFF1A\u74F6\u6E29\u518D\u9AD8\u4E5F\u4E0D\u4F1A\u589E\u52A0\u4E0D\u7A33\u5B9A\u5EA6", k: 1, cool: 1, clay: 1, p: [[0, -1.62], [0.82, -1.62], [0.96, -1.46], [1.5, -0.05], [1.66, 0.06]] },
    { n: "\u7535\u89E3\u69FD", t: "\u77F3\u58A8\u7535\u6781\u63A5\u7535\u6E90\uFF1A\u53EF\u4EE5\u4E3B\u52A8\u201C\u901A\u7535\u201D\u7535\u89E3\u74F6\u5185\u6EB6\u6DB2\uFF08\u6BCF\u56DE\u5408\u4E00\u6B21\uFF0C\u8017 1 \u884C\u52A8\uFF09", k: 1, rig: "el", act: ["EL", "\u26A1 \u901A\u7535"], p: [[0, -1.62], [1.2, -1.62], [1.28, -1.5], [1.28, 0.45], [1.36, 0.55]] },
    { n: "\u76D0\u6865\u539F\u7535\u6C60", t: "\u4E24\u4E2A\u534A\u7535\u6C60\u7528\u76D0\u6865\u8FDE\u901A\uFF1A\u6709\u91D1\u5C5E\u53C2\u4E0E\u7684\u53CD\u5E94\u4F24\u5BB3 +5\uFF0C\u4E0D\u7A33\u5B9A\u5EA6\u6DA8\u5F97\u6162\u4E24\u6210", k: 0.8, rig: "salt", d: (f, st) => /(^|\+)\d*(Zn|Fe|Cu|Al|Mg)(\+|→)/.test(st.eq) ? 5 : 0, p: [[0, -1.62], [0.95, -1.62], [1.02, -1.52], [1.02, 0.3], [1.1, 0.4]] },
    { n: "\u84B8\u998F\u88C5\u7F6E", t: "\u5E26\u51B7\u51DD\u7BA1\u548C\u63A5\u6536\u74F6\uFF1A\u53EF\u4EE5\u4E3B\u52A8\u201C\u84B8\u998F\u201D\uFF0C\u84B8\u51FA\u6EB6\u5242\u3001\u6790\u51FA\u6676\u4F53\uFF08\u6BCF\u56DE\u5408\u4E00\u6B21\uFF0C\u8017 1 \u884C\u52A8\uFF09", k: 1, rig: "still", act: ["EV", "\u2668 \u84B8\u998F"], p: [[0, -1.62], [0.6, -1.55], [1.1, -1.3], [1.38, -0.75], [1.3, -0.2], [0.9, 0.25], [0.4, 0.55], [0.4, 1.45], [0.56, 1.56]] }
  ];
  async function gearAct() {
    if (busy || marks || !acts || !me.act || !gear.act) return;
    busy = true;
    me.act = 0;
    excess = false;
    sel = [];
    await play(me, [card(gear.act[0])]);
    if (over()) return;
    busy = false;
    showFlask();
    render();
    if (!acts) foeTurn();
  }
  const WHY = ["\u684C\u5B50\u5E95\u4E0B\u4F38\u51FA\u4E00\u53EA\u624B\uFF0C\u628A\u4EEA\u5668\u8C03\u4E86\u5305", "\u70DB\u706B\u6643\u4E86\u4E00\u4E0B\uFF0C\u4EEA\u5668\u5C31\u4E0D\u662F\u539F\u6765\u90A3\u4E2A\u4E86", "\u515C\u5E3D\u4EBA\u6253\u4E86\u4E2A\u54CD\u6307", "\u5899\u4E0A\u7684\u773C\u775B\u7728\u4E86\u4E00\u4E0B", "\u6807\u672C\u7F50\u91CC\u4F20\u6765\u5495\u565C\u4E00\u58F0\uFF0C\u4F60\u7684\u4EEA\u5668\u53D8\u4E86\u6837", "\u4F60\u53D1\u8A93\u521A\u624D\u6CA1\u78B0\u8FC7\u5B83", "\u4E00\u53EA\u4E0D\u5B58\u5728\u7684\u732B\u628A\u5B83\u63A8\u4E0B\u4E86\u684C\uFF0C\u53C8\u8D54\u4E86\u4E00\u4E2A", "\u5B9E\u9A8C\u8BB0\u5F55\u4E0A\u7684\u5B57\u8FF9\u81EA\u5DF1\u6539\u4E86"];
  let gear = GEARS[0], gearMoved = false;
  function setGear(g) {
    gear = g;
    if (S) S.gear(g);
  }
  function gearStart() {
    gearMoved = false;
    me.gear = me.act = 1;
    setGear(GEARS[cfg.mode == "story" ? [0, 1, 4, 3, 6, 5, 7, 2][cfg.i % 8] : Math.random() * GEARS.length | 0]);
  }
  function gearRound() {
    me.gear = me.act = 1;
    if (cfg.mode == "story" || gearMoved || round < 4 || Math.random() > 0.1) return;
    gearMoved = true;
    const rest = GEARS.filter((g) => g !== gear);
    setGear(rest[Math.random() * rest.length | 0]);
    const why = WHY[Math.random() * WHY.length | 0];
    sfx("flash");
    flash("flash");
    banner("\u6362\u6210\u4E86" + gear.n, why + "<br>" + gear.t, "#c9a0ff", 2800);
    $("msg").textContent = why + "\uFF1A" + gear.n;
    record("\u795E\u79D8\u4E8B\u4EF6", "\u4EEA\u5668\u6362\u6210" + gear.n, [], why);
    showFlask();
  }
  function gearMenu() {
    if (busy) return;
    if (cfg.mode == "story") {
      $("msg").textContent = "\u672C\u7AE0\u56FA\u5B9A\u4F7F\u7528" + gear.n + "\uFF1A" + gear.t;
      return;
    }
    sfx("pick");
    const o = document.createElement("div");
    o.className = "ov home";
    o.style.cssText = "display:flex;z-index:30";
    o.innerHTML = `<div class="home-box" style="max-height:92vh;overflow:auto"><h1 class="small">\u6362\u4EEA\u5668</h1><p class="sub">\u74F6\u91CC\u7684\u4E1C\u897F\u548C\u4E0D\u7A33\u5B9A\u5EA6\u4F1A\u4E00\u8D77\u642C\u8FC7\u53BB \xB7 \u6BCF\u56DE\u5408\u4E00\u6B21</p>${GEARS.map((g, i) => `<button class="btn big" data-i="${i}" ${g === gear || !me.gear ? "disabled" : ""}>${g.n}${g === gear ? "\uFF08\u4F7F\u7528\u4E2D\uFF09" : ""}<small style="display:block;font-size:12px;opacity:.75;white-space:normal">${g.t}</small></button>`).join("")}<button class="btn go big" data-i="x">\u8FD4\u56DE</button></div>`;
    o.onclick = (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      o.remove();
      if (b.dataset.i == "x") return;
      me.gear = 0;
      setGear(GEARS[+b.dataset.i]);
      sfx("water");
      record("\u4F60", "\u6362\u7528" + gear.n, [], gear.t);
      showFlask();
      render();
      $("msg").textContent = "\u6362\u6210\u4E86" + gear.n + "\uFF1A" + gear.t;
    };
    document.body.append(o);
  }
  const QUESTS = [
    ["\u5236\u51FA\u7EA2\u8910\u8272\u6C89\u6DC0", (s) => s.eq.includes("Fe(OH)\u2083")],
    ["\u5236\u51FA\u84DD\u8272\u6C89\u6DC0", (s) => s.eq.includes("Cu(OH)\u2082\u2193")],
    ["\u5236\u51FA\u4E00\u79CD\u767D\u8272\u6C89\u6DC0", (s) => /(BaSO₄|CaCO₃|AgCl|BaCO₃|Mg\(OH\)₂|Al\(OH\)₃)↓/.test(s.eq)],
    ["\u5236\u51FA\u9EC4\u8272\u6C89\u6DC0", (s) => /(AgI|AgBr|PbI₂|Ag₃PO₄)↓/.test(s.eq)],
    ["\u653E\u51FA\u4E00\u79CD\u6C14\u4F53", (s) => s.eq.includes("\u2191")],
    ["\u5B8C\u6210\u4E00\u6B21\u6C27\u5316\u8FD8\u539F", (s) => electrons(s.eq) > 0],
    ["\u8F6C\u79FB 4 \u4E2A\u4EE5\u4E0A\u7535\u5B50", (s) => electrons(s.eq) >= 4]
  ];
  const QBONUS = 12, TOXIC = /Cl₂|SO₂|NO₂|H₂S|NH₃|CO(?!₂)/;
  const CLUE = { Cu: "\u84DD\u8272\u6EB6\u6DB2", Fe: "\u68D5\u9EC4\u8272\u6EB6\u6DB2", Fe2: "\u6D45\u7EFF\u8272\u6EB6\u6DB2", K: "\u9694\u84DD\u8272\u94B4\u73BB\u7483\u770B\uFF0C\u7130\u8272\u5448\u7D2B\u8272", Ba: "\u7130\u8272\u9EC4\u7EFF\u8272", Ca: "\u7130\u8272\u7816\u7EA2\u8272", Li: "\u7130\u8272\u7D2B\u7EA2\u8272", Sr: "\u7130\u8272\u6D0B\u7EA2\u8272", MnO4: "\u7D2B\u7EA2\u8272\u6EB6\u6DB2", Cr2O7: "\u6A59\u8272\u6EB6\u6DB2", CrO4: "\u9EC4\u8272\u6EB6\u6DB2", Br2: "\u6DF1\u7EA2\u68D5\u8272\u6DB2\u4F53\uFF0C\u6613\u6325\u53D1", Cl2g: "\u9EC4\u7EFF\u8272\u6C14\u4F53\uFF0C\u523A\u6FC0\u6027\u6C14\u5473", NH3g: "\u4F7F\u6E7F\u6DA6\u7684\u7EA2\u8272\u77F3\u854A\u8BD5\u7EB8\u53D8\u84DD", NO2g: "\u7EA2\u68D5\u8272\u6C14\u4F53", SO2g: "\u80FD\u4F7F\u54C1\u7EA2\u6EB6\u6DB2\u892A\u8272\u7684\u6C14\u4F53", Cum: "\u7D2B\u7EA2\u8272\u56FA\u4F53", CuO: "\u9ED1\u8272\u56FA\u4F53", Fe2O3: "\u7EA2\u68D5\u8272\u56FA\u4F53", Na2O2: "\u6DE1\u9EC4\u8272\u56FA\u4F53\uFF0C\u9047\u6C34\u5192\u6C14\u6CE1", Ag: "\u9047\u76D0\u9178\u751F\u6210\u4E0D\u6EB6\u4E8E\u785D\u9178\u7684\u767D\u8272\u6C89\u6DC0", CO3: "\u52A0\u9178\u653E\u51FA\u4F7F\u77F3\u7070\u6C34\u53D8\u6D51\u6D4A\u7684\u6C14\u4F53", I: "\u6EF4\u52A0\u6C2F\u6C34\u540E\u80FD\u4F7F\u6DC0\u7C89\u53D8\u84DD", Cl: "\u52A0\u785D\u9178\u94F6\u5F97\u767D\u8272\u6C89\u6DC0\uFF0C\u4E0D\u6EB6\u4E8E\u7A00\u785D\u9178", SO4: "\u52A0\u76D0\u9178\u65E0\u73B0\u8C61\uFF0C\u518D\u52A0\u6C2F\u5316\u94A1\u6709\u767D\u8272\u6C89\u6DC0" };
  let quest = null;
  const newQuest = () => {
    const r = QUESTS.filter((q) => q !== quest);
    quest = r[Math.random() * r.length | 0];
  };
  function questCheck(w2, steps) {
    if (!steps.some(quest[1])) return;
    const o = w2 == me ? foe : me, done = quest[0];
    newQuest();
    hurt(o, w2 == me ? "foe" : "me", QBONUS);
    record(w2 == me ? "\u4F60" : cfg.name, "\u5B8C\u6210\u5B9E\u9A8C\u4EFB\u52A1", [], done + "\uFF0C\u989D\u5916\u4F24\u5BB3 " + QBONUS);
    setTimeout(() => banner("\u4EFB\u52A1\u5B8C\u6210\uFF01", done + "<br>\u989D\u5916\u4F24\u5BB3 " + QBONUS, "#8ff5a0", 1800), 900);
  }
  function mystery() {
    if (me.hand.some((c) => c.mys) || Math.random() > 0.35) return;
    const list = me.hand.filter((c) => CLUE[c.k]);
    if (list.length) list[Math.random() * list.length | 0].mys = 1;
  }
  function maskCards() {
    for (const c of me.hand) {
      const el = document.querySelector(`[data-id="${c.id}"]`);
      if (!el) continue;
      let m = el.querySelector(".mask");
      if (!c.mys) {
        if (m) m.remove();
        continue;
      }
      if (!m) {
        m = document.createElement("span");
        m.className = "mask";
        m.innerHTML = `<b>\uFF1F</b><small>${CLUE[c.k]}</small>`;
        el.append(m);
      }
    }
    if (sel.some((c) => c.mys)) {
      $("pot").textContent = "\u672A\u77E5\u8BD5\u5242";
      $("msg").textContent = "\u672A\u77E5\u8BD5\u5242\uFF1A" + sel.filter((c) => c.mys).map((c) => CLUE[c.k]).join("\uFF1B");
    }
  }
  const toxics = () => flask.gas.filter((g) => TOXIC.test(g));
  function fume(w2) {
    const t = toxics();
    if (!t.length) return;
    hurt(w2, w2 == me ? "me" : "foe", 3 * t.length);
    record(w2 == me ? "\u4F60" : cfg.name, "\u5438\u5165\u5C3E\u6C14", [], t.join("\u3001") + "\uFF0C\u53D7\u5230 " + 3 * t.length + " \u70B9\u4F24\u5BB3");
  }
  function absorb() {
    if (busy || !acts || !toxics().length) return;
    acts--;
    const t = toxics();
    flask.gas = flask.gas.filter((g) => !TOXIC.test(g));
    gasMark = gasMark.filter((g) => !TOXIC.test(g));
    sfx("water");
    record("\u4F60", "\u5C3E\u6C14\u5438\u6536", [], "\u5438\u6536\u4E86 " + t.join("\u3001"));
    showFlask();
    render();
    $("msg").textContent = "\u5C3E\u6C14\u5DF2\u5438\u6536";
    if (!acts) foeTurn();
  }
  async function revealMys(cards, froms) {
    const ghosts = await Promise.all(cards.map(async (c, i) => {
      if (!c.mys) return null;
      const el = document.querySelector(`#hand [data-id="${c.id}"]`);
      if (!el) return null;
      const r = el.getBoundingClientRect(), cx = r.x + r.width / 2, cy = r.y + r.height / 2, w0 = el.offsetWidth, big = Math.min(1.6 * w0, 130), tx = Math.max(big / 2 + 8, Math.min(innerWidth - big / 2 - 8, cx)), ty = cy - big * 0.95;
      const g = document.createElement("div");
      g.className = "reveal-card flipcard";
      g.style.setProperty("--h", C[c.k][2]);
      g.innerHTML = `<div class="rc-face"><b>${C[c.k][0]}</b><span class="art"><span class="mol">${atoms(c.k).map((a) => `<i style="--a:${AC[a]}"></i>`).join("") || `<em>${C[c.k][0]}</em>`}</span></span><small>${C[c.k][1]}</small><span class="rc-kind">${C[c.k][3]}</span></div>
 <div class="reveal-cover"><span class="rc-q">?</span><small>${CLUE[c.k] || ""}</small></div>`;
      document.body.append(g);
      el.style.visibility = "hidden";
      const at = (x, y, w2, ry = 0) => `translate(${x - 69}px,${y - 98}px) perspective(700px) scale(${w2 / 138}) rotateY(${ry}deg)`;
      const go = (a, b, ms, ease = "ease-out") => g.animate([{ transform: a }, { transform: b }], { duration: ms, easing: ease, fill: "forwards" }).finished;
      await go(at(cx, cy, w0), at(tx, ty, big), 240);
      await go(at(tx, ty, big), at(tx, ty, big, 90), 170, "ease-in");
      g.querySelector(".reveal-cover").remove();
      sfx("crystal");
      await go(at(tx, ty, big, -90), at(tx, ty, big), 220);
      burst("crystal", tx, ty, 0.4);
      await wait(650);
      froms[i] = [tx, ty];
      return g;
    }));
    return ghosts;
  }
  function throwGhost(g) {
    sfx("throw");
    const from = getComputedStyle(g).transform, m = new DOMMatrix(from), r = g.getBoundingClientRect(), [px, py] = pot3(), dx = px - (r.x + r.width / 2), dy = py - (r.y + r.height / 2), k = [], N = 24, s0 = r.width / 138;
    for (let i = 0; i <= N; i++) {
      const t = i / N, e = t * t * (3 - 2 * t), lift = -Math.sin(Math.PI * t) * 90, s = s0 * (1 - 0.82 * e);
      k.push({ transform: `translate(${m.e + dx * e}px,${m.f + dy * e + lift}px) scale(${s}) rotate(${e * 300}deg)`, opacity: t > 0.86 ? (1 - t) / 0.14 : 1, offset: t });
    }
    return g.animate(k, { duration: 620, fill: "forwards" }).finished.then(() => {
      burst("crystal", px, py, 0.5);
      g.remove();
    });
  }
  const ALL_EXTRA = "Fem Cum Alm Mgm Cm Sm H2g O2g Cl2g SO2g NH3g N2g CuO Fe2O3 Al2O3 SiO2 Na2O2 H2O2 NH3w dHNO3 cHNO3 cH2SO4 Cr2O7 Br HT HT IG IG HI CAT LT EL EL ICE cHCl cHCl MnO2 MnO2 cHNO3 dHNO3 cH2SO4 Na Fem Fem Cm Cm Alm Mgm Zn O2g H2g HT ICE".split(" ");
  const POOLS = { all: () => [...POOL, ...POOL, ...ALL_EXTRA], basic: () => [...POOL] };
  const COND = ["\u6761\u4EF6", "\u64CD\u4F5C"];
  const rnd = (a) => a[Math.random() * a.length | 0];
  const bottle = (f) => [f.ions.length && "\u6EB6\u6DB2 " + f.ions.map((k) => k == fogK ? "\uFF1F\uFF1F" : SPEC[k] || C[k][0]).join(" "), f.ppt.length && "\u56FA\u4F53 " + f.ppt.join(" "), f.gas.length && "\u6C14\u4F53 " + f.gas.join(" ")].filter(Boolean).join("\uFF1B") || "\u6E05\u6C34";
  function createGame(o) {
    let G, ev = [], uid = 0;
    const P = () => G.p;
    const card2 = (k) => ({ k, id: ++uid });
    const draw = (w2, n) => {
      while (n-- > 0 && w2.hand.length < 7) w2.hand.push(card2(rnd(G.pool)));
    };
    const load = () => {
      flask = G.flask;
      risk = G.risk;
      rule = G.rule;
      fogK = G.fogK;
      LOCK = ruleIs("\u51DD\u56FA");
      gear = GEARS[G.gear];
      quest = QUESTS[G.quest];
      calm = 0;
    };
    const save = () => {
      G.flask = flask;
      G.risk = risk;
      G.fogK = fogK;
      G.gear = GEARS.indexOf(gear);
      G.quest = QUESTS.indexOf(quest);
    };
    const pub = (w2) => ({ hp: w2.hp, max: w2.max, s: w2.s, b: w2.b, p: w2.p, r: w2.r, chain: w2.chain, swap: w2.swap, dump: w2.dump, drop: w2.drop, gear: w2.gear, act: w2.act, endCD: w2.endCD, n: w2.hand.length });
    const snap = () => {
      save();
      ev.push(JSON.parse(JSON.stringify({ k: "snap", flask, risk, rule: G.rule, gear: G.gear, quest: G.quest, fogK, round: G.round, turn: G.turn, acts: G.acts, p: P().map((w2) => ({ ...pub(w2), hand: w2.hand })) })));
    };
    const E2 = (k, d) => ev.push({ k, ...d });
    const wait2 = (ms) => E2("wait", { ms });
    const msg = (seat, text2, mineText) => E2("msg", { seat, text: text2, mineText });
    const record2 = (seat, act, steps, note) => {
      const entry = { turn: G.round, seat, act, steps, note, hp: P().map((w2) => Math.max(0, w2.hp)), bottle: bottle(flask) };
      G.log.push(entry);
      E2("log", { entry });
    };
    const float = (seat, text2, color) => E2("float", { seat, text: text2, color });
    const dead = () => P().some((w2) => w2.hp <= 0);
    function finish(winner, reason) {
      if (G.over) return;
      const stats = P().map((w2) => ({ dmg: w2.dmg, heal: w2.heal, shield: w2.shield, rx: w2.rx, plays: w2.plays, hit: w2.hit, maxChain: w2.maxChain, bestDmg: w2.bestDmg, bestEq: w2.bestEq, hp: Math.max(0, w2.hp) }));
      G.over = { winner, reason, stats };
      snap();
      E2("over", { winner, reason, stats });
    }
    function check() {
      if (G.over) return true;
      const [a, b] = P();
      if (a.hp > 0 && b.hp > 0) return false;
      finish(a.hp <= 0 && b.hp <= 0 ? 1 - G.turn : a.hp <= 0 ? 1 : 0, "ko");
      return true;
    }
    function hurt2(seat, n) {
      const w2 = P()[seat], block = Math.min(w2.s, n);
      w2.s -= block;
      w2.hp -= n - block;
      E2("hurt", { seat, block, n });
    }
    function useful(w2, c) {
      const a = resolve(c.k, flask);
      return a.steps.length || w2.hand.some((d) => d !== c && resolve(d.k, a).steps.length);
    }
    function mercy(w2) {
      if (!w2.hand.length || w2.hand.some((c) => useful(w2, c))) return;
      const i = Math.random() * w2.hand.length | 0;
      for (let n = 0; n < 80; n++) {
        w2.hand[i] = card2(rnd(G.pool));
        if (useful(w2, w2.hand[i])) return;
      }
    }
    function vent() {
      if (ruleIs("\u5BC6\u95ED")) return;
      const out = [];
      for (const x of gear.open ? [...flask.gas] : G.gasMark) {
        const i = flask.gas.indexOf(x);
        if (i >= 0) {
          flask.gas.splice(i, 1);
          out.push(x);
        }
      }
      G.gasMark = [...flask.gas];
      if (out.length) {
        record2(null, out.join("\u3001") + " \u9038\u51FA\u74F6\u53E3", [], "\u6C14\u4F53\u4FDD\u7559\u4E24\u56DE\u5408\u540E\u9038\u51FA");
        msg(null, out.join("\u3001") + " \u9038\u51FA\u74F6\u53E3");
      }
    }
    function addRisk2(seat, steps) {
      risk = Math.max(0, riskAfter(flask, steps) - calm);
      calm = 0;
      snap();
      if (risk < 100) return;
      wait2(500);
      risk = 0;
      fogK = null;
      flask = empty();
      holdHeat();
      G.gasMark = [];
      E2("shatter", { seat, dmg: BOOM });
      hurt2(seat, BOOM);
      record2(seat, "\u70B8\u74F6", [], "\u4E0D\u7A33\u5B9A\u5EA6\u6EE1\u4E86\uFF0C\u53D7\u5230 " + BOOM + " \u70B9\u4F24\u5BB3");
      snap();
      wait2(1500);
      const rest = GEARS.filter((g) => g !== gear);
      gear = rnd(rest);
      snap();
      wait2(800);
    }
    function questCheck2(seat, steps) {
      if (!steps.some(quest[1])) return;
      const done = quest[0];
      quest = rnd(QUESTS.filter((q) => q !== quest));
      hurt2(1 - seat, QBONUS);
      record2(seat, "\u5B8C\u6210\u5B9E\u9A8C\u4EFB\u52A1", [], done + "\uFF0C\u989D\u5916\u4F24\u5BB3 " + QBONUS);
      E2("banner", { seat: null, title: "\u4EFB\u52A1\u5B8C\u6210\uFF01", sub: done + "<br>\u989D\u5916\u4F24\u5BB3 " + QBONUS, color: "#8ff5a0", ms: 1800 });
      wait2(900);
    }
    function play2(seat, cards, ex) {
      const w2 = P()[seat], o2 = P()[1 - seat];
      const names = cards.map((c) => C[c.k][0]).join(" + "), syn = cards.length > 1 ? synthOf(cards.map((c) => c.k)) : null;
      E2("fly", { seat, cards: cards.map((c) => ({ k: c.k, id: c.id, mys: c.mys || 0 })) });
      w2.hand = w2.hand.filter((x) => !cards.includes(x));
      calm = cards.reduce((t, c) => t + ({ ICE: 25, FL: 15 }[c.k] || 0), 0);
      G.acts -= cards.length > 1 || ex ? 2 : 1;
      snap();
      if (syn) {
        w2.plays++;
        w2.hand.push(card2(syn));
        E2("synth", { seat, text: names + " \u2192 " + C[syn][0], got: C[syn][0] });
        record2(seat, "\u5408\u6210 " + names + " \u2192 " + C[syn][0], [], "\u5408\u6210\u724C\u56DE\u5230\u624B\u724C");
        snap();
        wait2(700);
        addRisk2(seat, []);
        return;
      }
      let out;
      if (cards.length > 1) {
        let f = empty(), steps = [];
        for (const c of cards) {
          f = resolve(c.k, f);
          steps.push(...f.steps);
        }
        float(null, "\u9884\u53CD\u5E94\uFF01", "#ffd36a");
        let cur = clone(flask);
        cur.ppt.push(...f.ppt);
        cur.gas.push(...f.gas);
        for (const ion of f.ions) {
          cur = resolve(ion, cur);
          steps.push(...cur.steps);
        }
        out = { ...cur, steps };
      } else out = resolve(cards[0].k, flask, ex);
      if (ph(flask)[2] != 7 && Math.abs(ph(out)[2] - 7) < 0.1 && out.steps.some((s) => s.eq.startsWith("H\u207A+OH\u207B"))) out.steps.push({ eq: "pH = 7", e: { d: 6 }, fx: "flash", see: "\u6307\u793A\u5242\u6070\u597D\u53D8\u8272" });
      const before = flask;
      E2("thrown", { seat, keys: cards.map((c) => c.k) });
      const act = (ex ? "\u8FC7\u91CF\u6295\u5165 " : "\u6295\u5165 ") + names, done = [];
      w2.plays++;
      if (out.steps.length) w2.hit++;
      const solids = before.ppt.length;
      flask = clone(out);
      holdHeat();
      if (radiation(flask) > radiation(before)) {
        msg(null, "\u653E\u5C04\u6027\u79BB\u5B50\u8FDB\u74F6\uFF1A\u6BCF\u56DE\u5408\u5F00\u59CB\u6263\u8840\uFF0C\u6C89\u6DC0\u4E0B\u6765\u624D\u80FD\u5C01\u4F4F");
        E2("banner", { seat: null, title: "\u2622 \u653E\u5C04\u6027", sub: "\u7559\u5728\u6EB6\u6DB2\u91CC\u4F1A\u6301\u7EED\u4F24\u4EBA\uFF0C\u6C89\u6DC0\u53EF\u5C01\u4F4F", color: "#b8ff30", ms: 1500 });
        wait2(900);
      }
      if (ruleIs("\u51DD\u56FA") && flask.ppt.length > solids) {
        w2.s += 4;
        w2.shield += 4;
        float(seat, "\u51DD\u56FA\u62A4\u76FE +4", "#b9d8ff");
      }
      if (!out.steps.length) {
        snap();
        const cond = C[cards[0].k][3] == "\u6761\u4EF6";
        msg(seat, names + (cond ? " \u6CA1\u6709\u80FD\u5F15\u53D1\u7684\u53CD\u5E94" : " \u7559\u5728\u74F6\u4E2D"));
        wait2(600);
      }
      let n = 0;
      for (const st of out.steps) {
        const up = Math.min(99 - risk, Math.round(5 * gear.k * 0.75));
        if (up > 0) {
          risk += up;
          calm += up;
          snap();
          float(null, "\u4E0D\u7A33\u5B9A +" + up, "#ffb060");
        }
        w2.rx++;
        w2.maxChain = Math.max(w2.maxChain, w2.chain + 1);
        const m = [1, 1.5, 2][Math.min(w2.chain, 2)], rate = flask.t >= 2 ? 1.25 : 1, e = fixed(st), type = st.fx;
        w2.chain++;
        if (e.d && !st.filter) e.d = Math.round(e.d * m * rate);
        if (e.d && ruleIs("\u7194\u7089") && (type == "gas" || st.eq.includes("\u2191"))) e.d += 3;
        if (e.d && gear.d) e.d += gear.d(flask, st);
        if (n++ || m > 1) {
          float(null, m > 1 ? "\u8FDE\u9501 \xD7" + m : "\u8FDE\u9501\u53CD\u5E94\uFF01", "#ffd36a");
          wait2(500);
        }
        const eff = text(e);
        E2("react", { seat, eq: st.eq, see: st.see || "", eff, how: e.how || "", fx: type, col: st.col, evap: st.evap ? 1 : 0, d: e.d || 0 });
        wait2(450);
        if (e.d) {
          w2.dmg += e.d;
          if (e.d > w2.bestDmg) {
            w2.bestDmg = e.d;
            w2.bestEq = st.eq;
          }
          hurt2(1 - seat, e.d);
          E2("hit", { seat: 1 - seat });
        }
        if (e.s) {
          w2.s += e.s;
          w2.shield += e.s;
          E2("sfx", { n: "shield" });
          float(seat, "\u62A4\u76FE +" + e.s, "#b9d8ff");
        }
        if (e.h) {
          E2("sfx", { n: "heal" });
          const got = Math.min(w2.max - w2.hp, e.h), over2 = e.h - got;
          w2.hp += got;
          w2.heal += got;
          if (got) float(seat, "+" + got, "#8ff5a8");
          if (over2 >= 2) {
            w2.s += Math.floor(over2 / 2);
            wait2(250);
            float(seat, "\u6EA2\u51FA\u8F6C\u62A4\u76FE +" + Math.floor(over2 / 2), "#b9d8ff");
          }
        }
        if (e.r) {
          w2.r = Math.min(3, w2.r + e.r);
          float(seat, "\u6301\u7EED\u56DE\u590D", "#8ff5a8");
        }
        if (e.b) o2.b += e.b;
        if (e.p) o2.p += e.p;
        if (e.q && o2.hand.length) {
          o2.hand.splice(Math.random() * o2.hand.length | 0, 1);
          float(1 - seat, "\u624B\u724C \u22121", "#ddffff");
        }
        done.push({ eq: st.eq, see: st.see, eff });
        snap();
        if (dead()) break;
        wait2(2900);
      }
      record2(seat, act, done, done.length ? "" : C[cards[0].k][3] == "\u6761\u4EF6" ? "\u74F6\u4E2D\u6CA1\u6709\u6EE1\u8DB3\u8BE5\u6761\u4EF6\u7684\u53CD\u5E94\u7269" : "\u74F6\u4E2D\u6682\u65F6\u6CA1\u6709\u80FD\u548C\u5B83\u53CD\u5E94\u7684\u7269\u8D28");
      questCheck2(seat, out.steps);
      if (!dead()) addRisk2(seat, out.steps);
      snap();
      wait2(300);
    }
    function status(seat) {
      const w2 = P()[seat], evs = [];
      if (w2.r && w2.hp > 0) {
        const got = Math.min(w2.max - w2.hp, 4);
        w2.hp += got;
        w2.heal += got;
        w2.r--;
        if (got) {
          float(seat, "\u56DE\u590D +" + got, "#8ff5a8");
          evs.push("\u6301\u7EED\u56DE\u590D +" + got);
        }
      }
      if (w2.b) {
        w2.hp -= w2.b;
        float(seat, "\u707C\u70E7 \u2212" + w2.b, "#ffb347");
        evs.push("\u707C\u70E7 \u2212" + w2.b);
        w2.b--;
      }
      const rad = radiation(flask);
      if (rad) {
        w2.hp -= rad;
        float(seat, "\u8F90\u5C04 \u2212" + rad, "#b8ff30");
        evs.push("\u8F90\u5C04 \u2212" + rad);
      }
      if (w2.p) {
        w2.hp -= w2.p;
        float(seat, "\u4E2D\u6BD2 \u2212" + w2.p, "#b7e34b");
        evs.push("\u4E2D\u6BD2 \u2212" + w2.p);
        w2.p--;
      }
      if (evs.length) {
        record2(seat, "\u56DE\u5408\u7ED3\u7B97", [], evs.join("\uFF0C"));
        snap();
      }
    }
    function fume2(seat) {
      const t = toxics();
      if (!t.length) return;
      hurt2(seat, 3 * t.length);
      record2(seat, "\u5438\u5165\u5C3E\u6C14", [], t.join("\u3001") + "\uFF0C\u53D7\u5230 " + 3 * t.length + " \u70B9\u4F24\u5BB3");
      snap();
    }
    function arenaRoundS() {
      if (ruleIs("\u9178\u96FE") || ruleIs("\u78B1\u96FE")) {
        const k = ruleIs("\u9178\u96FE") ? "H" : "OH";
        if (flask.ions.filter((x) => x == k).length < 3) {
          const r = resolve(k, flask);
          flask = clone(r);
          holdHeat();
          record2(null, "\u573A\u5730 " + RULES[rule].n + "\uFF1A\u6EF4\u5165 " + C[k][0], r.steps.map((s) => ({ eq: s.eq, see: s.see, eff: "" })), "");
          msg(null, RULES[rule].n + "\uFF1A\u6EF4\u5165 " + C[k][0]);
        }
      }
      if (ruleIs("\u8FF7\u96FE") && G.round % 3 == 1) {
        const hide = ["H", "OH", "Cl", "SO4", "CO3", "Ba", "Ag", "Cu", "Ca", "NH4", "I", "SCN"];
        let c = hide.filter((k) => flask.ions.includes(k));
        if (!c.length) {
          c = hide.filter((k) => !resolve(k, flask).steps.length);
          if (c.length) {
            const k = rnd(c);
            flask.ions.push(k);
            c = [k];
          }
        }
        fogK = rnd(c) || null;
        if (fogK) msg(null, "\u8FF7\u96FE\uFF1A\u74F6\u91CC\u6709\u4E00\u79CD\u4E1C\u897F\u770B\u4E0D\u6E05\u4E86");
      }
    }
    function newRound() {
      G.round++;
      vent();
      if (flask.p) flask.p -= Math.sign(flask.p);
      if (flask.t) {
        const steps = [];
        flask.t -= Math.sign(flask.t);
        shift(flask, steps);
        if (steps.length) {
          record2(null, "\u6E29\u5EA6\u56DE\u843D", steps.map((s) => ({ eq: s.eq, see: s.see, eff: "" })), "");
          E2("banner", { seat: null, title: steps[0].eq, sub: steps[0].see, color: "#f4ead6", ms: 1700 });
        }
      }
      holdHeat();
      arenaRoundS();
      if (!G.gearMoved && G.round >= 4 && Math.random() < 0.1) {
        G.gearMoved = true;
        gear = rnd(GEARS.filter((g) => g !== gear));
        const why = rnd(WHY);
        E2("banner", { seat: null, title: "\u6362\u6210\u4E86" + gear.n, sub: why + "<br>" + gear.t, color: "#c9a0ff", ms: 2800 });
        msg(null, why + "\uFF1A" + gear.n);
        record2(null, "\u795E\u79D8\u4E8B\u4EF6\uFF1A\u4EEA\u5668\u6362\u6210" + gear.n, [], why);
        E2("sfx", { n: "flash" });
        wait2(1200);
      }
    }
    function startTurn(seat, acts2) {
      const w2 = P()[seat];
      G.turn = seat;
      G.acts = acts2;
      G.turns++;
      E2("turn", { seat, acts: acts2 });
      w2.s = 0;
      fill(w2);
      mercy(w2);
      status(seat);
      if (check()) return;
      fill(w2);
      w2.swap = 1;
      w2.drop = 1;
      w2.gear = 1;
      w2.act = 1;
      w2.chain = 0;
      if (w2.endCD > 0) w2.endCD--;
      if (!w2.hand.some((c) => c.mys) && Math.random() <= 0.35) {
        const list = w2.hand.filter((c) => CLUE[c.k]);
        if (list.length) rnd(list).mys = 1;
      }
      snap();
    }
    const fill = (w2) => draw(w2, 7 - w2.hand.length);
    function endTurn() {
      const seat = G.turn;
      fume2(seat);
      if (check()) return;
      const next = 1 - seat;
      if (next == G.first) {
        newRound();
        if (check()) return;
      }
      startTurn(next, 2);
    }
    const afterAct = () => {
      if (check()) return;
      if (G.acts <= 0) endTurn();
    };
    const ACT = {
      play(w2, seat, m) {
        const ids = m.ids;
        if (!Array.isArray(ids) || ids.length < 1 || ids.length > 3 || new Set(ids).size != ids.length) return;
        const cards = ids.map((id) => w2.hand.find((c) => c.id === id));
        if (cards.some((c) => !c)) return;
        const ex = !!m.ex && cards.length == 1;
        if (G.acts < (cards.length > 1 || ex ? 2 : 1)) return;
        if (cards.length > 1 && cards.some((c) => !["\u9633", "\u9634"].includes(C[c.k][3])) || ex && COND.includes(C[cards[0].k][3])) return;
        play2(seat, cards, ex);
        afterAct();
        return 1;
      },
      drop(w2, seat, m) {
        const i = flask.ions.indexOf(m.key);
        if (!w2.drop || i < 0 || G.acts < 1) return;
        const k = flask.ions[i];
        flask.ions.splice(i, 1);
        w2.drop = 0;
        E2("sfx", { n: "water" });
        record2(seat, "\u7528\u6EF4\u7BA1\u5438\u8D70 " + (SPEC[k] || C[k][0]), [], "");
        snap();
        return 1;
      },
      swap(w2, seat, m) {
        if (!w2.swap || !Array.isArray(m.ids)) return;
        const out = w2.hand.filter((c) => m.ids.includes(c.id));
        if (!out.length) return;
        w2.hand = w2.hand.filter((c) => !out.includes(c));
        draw(w2, out.length);
        mercy(w2);
        w2.swap = 0;
        record2(seat, "\u6362\u724C " + out.length + " \u5F20", [], "");
        msg(seat, "\u6362\u4E86 " + out.length + " \u5F20\u724C");
        snap();
        return 1;
      },
      dump(w2, seat) {
        if (!w2.dump || !(flask.ions.length + flask.ppt.length + flask.gas.length)) return;
        w2.dump = 0;
        const d = bottle(flask);
        flask = empty();
        holdHeat();
        risk = 0;
        fogK = null;
        G.gasMark = [];
        E2("sfx", { n: "water" });
        record2(seat, "\u5012\u7A7A\u70E7\u74F6", [], "\u5012\u6389\uFF1A" + d);
        msg(seat, "\u70E7\u74F6\u5012\u7A7A\u4E86");
        snap();
        return 1;
      },
      end(w2, seat) {
        if (w2.endCD > 0) return;
        w2.endCD = 3;
        record2(seat, "\u63D0\u524D\u7ED3\u675F\u56DE\u5408", [], "\u7ED3\u675F\u56DE\u5408\u8FDB\u5165 3 \u56DE\u5408\u51B7\u5374");
        endTurn();
        return 1;
      },
      gear(w2, seat, m) {
        const g = GEARS[m.i];
        if (!w2.gear || !g || g === gear) return;
        w2.gear = 0;
        gear = g;
        E2("sfx", { n: "water" });
        record2(seat, "\u6362\u7528" + g.n, [], g.t);
        msg(seat, "\u6362\u6210\u4E86" + g.n + "\uFF1A" + g.t);
        snap();
        return 1;
      },
      gearAct(w2, seat) {
        if (!G.acts || !w2.act || !gear.act) return;
        w2.act = 0;
        const c = card2(gear.act[0]);
        w2.hand.push(c);
        play2(seat, [c], false);
        afterAct();
        return 1;
      },
      absorb(w2, seat) {
        const t = toxics();
        if (!G.acts || !t.length) return;
        G.acts--;
        flask.gas = flask.gas.filter((x) => !TOXIC.test(x));
        G.gasMark = G.gasMark.filter((x) => !TOXIC.test(x));
        E2("sfx", { n: "water" });
        record2(seat, "\u5C3E\u6C14\u5438\u6536", [], "\u5438\u6536\u4E86 " + t.join("\u3001"));
        msg(seat, "\u5C3E\u6C14\u5DF2\u5438\u6536");
        snap();
        afterAct();
        return 1;
      }
    };
    const flush = () => {
      save();
      const out = ev;
      ev = [];
      return out;
    };
    return {
      start() {
        const first = Math.random() * 2 | 0;
        G = {
          pool: (POOLS[o.deck] || POOLS.all)(),
          flask: empty(),
          risk: 0,
          rule: o.rule >= 0 && o.rule < RULES.length ? o.rule : Math.random() * RULES.length | 0,
          fogK: null,
          gear: o.gear >= 0 && o.gear < GEARS.length ? o.gear : Math.random() * GEARS.length | 0,
          quest: Math.random() * QUESTS.length | 0,
          gearMoved: false,
          gasMark: [],
          round: 1,
          turn: first,
          first,
          turns: 0,
          acts: 0,
          log: [],
          over: null,
          p: [0, 1].map(() => ({ hp: o.hp, max: o.hp, s: 0, b: 0, p: 0, r: 0, chain: 0, swap: 1, dump: 1, drop: 1, gear: 1, act: 1, endCD: 0, hand: [], rx: 0, dmg: 0, heal: 0, shield: 0, plays: 0, hit: 0, maxChain: 0, bestDmg: 0, bestEq: "" }))
        };
        load();
        holdHeat();
        P().forEach((w2) => {
          fill(w2);
          mercy(w2);
        });
        record2(null, "\u573A\u5730 " + RULES[rule].n, [], RULES[rule].d);
        E2("start", { first });
        snap();
        msg(null, "\u573A\u5730\xB7" + RULES[rule].n + "\uFF1A" + RULES[rule].d + " \u672C\u5C40\u4EEA\u5668\xB7" + gear.n);
        E2("banner", { seat: null, title: "\u5BF9\u5C40\u5F00\u59CB", sub: "\u573A\u5730\xB7" + RULES[rule].n, color: "#ff8a6a", ms: 2e3 });
        wait2(1600);
        arenaRoundS();
        startTurn(first, 1);
        return flush();
      },
      act(seat, m) {
        if (!G || G.over || G.turn !== seat || !Object.prototype.hasOwnProperty.call(ACT, m.a)) return null;
        load();
        const ok = ACT[m.a](P()[seat], seat, m);
        const out = flush();
        return ok ? out : null;
      },
      timeout() {
        if (!G || G.over) return null;
        load();
        record2(G.turn, "\u8D85\u65F6", [], "\u56DE\u5408\u65F6\u95F4\u5230\uFF0C\u81EA\u52A8\u7ED3\u675F");
        endTurn();
        return flush();
      },
      forfeit(seat, reason) {
        if (!G || G.over) return null;
        load();
        finish(1 - seat, reason);
        return flush();
      },
      get over() {
        return G && G.over;
      },
      get turn() {
        return G.turn;
      },
      get turns() {
        return G.turns;
      },
      get log() {
        return G.log;
      },
      // 断线重连用：当前完整状态
      resume() {
        load();
        snap();
        return flush();
      },
      // Durable Object 持久化：导出/恢复整局状态
      serialize() {
        save();
        return JSON.parse(JSON.stringify({ G, uid }));
      },
      loadState(s) {
        G = s.G;
        uid = s.uid;
        ev = [];
        load();
      }
    };
  }
  return {
    createGame: (opts) => createGame(opts),
    restore: (state) => {
      const g = createGame({ hp: 60, rule: 0, gear: 0, deck: "all" });
      g.loadState(state);
      return g;
    },
    info: { rules: RULES.map((r) => r.n), gears: GEARS.map((g) => g.n) }
  };
}

// src/ranks.js
var RANKS = [
  { n: "\u5B66\u5F92", pts: 0, skin: "\u5B88\u76D0\u4EBA", c: "#c8bfae" },
  { n: "\u52A9\u624B", pts: 100, skin: "\u9508\u7532\u536B\u58EB", c: "#d89060" },
  { n: "\u7814\u7A76\u5458", pts: 250, skin: "\u761F\u75AB\u70BC\u91D1\u5E08", c: "#8fd880" },
  { n: "\u70BC\u91D1\u5E08", pts: 450, skin: "\u94DD\u9762\u796D\u53F8", c: "#9fd0f0" },
  { n: "\u5927\u5E08", pts: 700, skin: "\u53CC\u9762\u6C99\u6F0F", c: "#c9a0ff" },
  { n: "\u5B97\u5E08", pts: 1e3, skin: "\u5E7D\u7130\u4E4B\u4E3B", c: "#ffd36a" },
  { n: "\u964D\u4E34\u8005", pts: 1500, skin: "\u964D\u4E34\u8005", c: "#7dffc8" }
];
var rankOf = (p) => RANKS.reduce((r, x, i) => p >= x.pts ? i : r, 0);
var QUICK = ["\u4F60\u597D\uFF01", "\u8BF7\u591A\u6307\u6559", "\u6253\u5F97\u597D", "\u624B\u4E0B\u7559\u60C5", "\u8FD9\u6CE2\u5389\u5BB3", "\u6211\u5931\u8BEF\u4E86", "\u5FEB\u51FA\u724C\u5440", "\u54C8\u54C8\u54C8", "\u518D\u6765\u4E00\u5C40", "\u8C22\u8C22\uFF0C\u4E0B\u6B21\u89C1"];

// src/worker.js
var engine = createEngine();
var PBKDF2_ITER = 6e3;
var hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
var unhex = (s) => new Uint8Array(s.match(/../g).map((x) => parseInt(x, 16)));
async function sha(s) {
  return hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
}
async function pbkdf2(pw, saltHex, iter) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: unhex(saltHex), iterations: iter }, key, 256));
}
var randHex = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));
async function tokenEq(got, expected) {
  const [a, b] = await Promise.all([sha(String(got)), sha(String(expected))]);
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
var keyOf = (n) => n.normalize("NFKC").toLowerCase();
var cleanName = (n) => {
  if (typeof n != "string") return null;
  n = n.normalize("NFKC").trim();
  return /^[\p{L}\p{N}_]{2,12}$/u.test(n) ? n : null;
};
var RENAME_MS = 864e5;
var face = (u) => ({ av: u.av || 0, pic: u.pic || 0, toyAvatar: u.toyAvatar || "" });
var profile = (u) => ({ ...face(u), renameAt: (u.renamed || 0) + RENAME_MS, uid: u.uid, name: u.name, pts: u.pts, best: u.best, skin: u.skin, wins: u.wins, losses: u.losses });
var badge = (u) => ({ ...face(u), uid: u.uid, name: u.name, pts: u.pts, rank: rankOf(u.pts), skin: u.skin });
var clean = (t, n) => typeof t == "string" ? [...t.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e]/g, "").trim()].slice(0, n).join("") : "";
var GameServer = class {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
    this.sql = ctx.storage.sql;
    this.GRACE = +env.GRACE_MS || 6e4;
    this.users = /* @__PURE__ */ new Map();
    this.rooms = /* @__PURE__ */ new Map();
    this.hits = /* @__PURE__ */ new Map();
    this.pairWins = /* @__PURE__ */ new Map();
    this.missed = /* @__PURE__ */ new Set();
    this.chats = /* @__PURE__ */ new Map();
    this.byUid = /* @__PURE__ */ new Map();
    ctx.blockConcurrencyWhile(async () => { try {
      this.sql.exec(`CREATE TABLE IF NOT EXISTS users (key TEXT PRIMARY KEY, data TEXT);
        CREATE TABLE IF NOT EXISTS rooms (no TEXT PRIMARY KEY, data TEXT);
        CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT);
        CREATE TABLE IF NOT EXISTS chats (id TEXT PRIMARY KEY, data TEXT);
        CREATE TABLE IF NOT EXISTS avatars (uid TEXT PRIMARY KEY, data TEXT);
        CREATE TABLE IF NOT EXISTS matches (id TEXT PRIMARY KEY, data TEXT);
        CREATE TABLE IF NOT EXISTS adminlog (id INTEGER PRIMARY KEY AUTOINCREMENT, at INTEGER, action TEXT, target TEXT, detail TEXT)`);
      for (const row of this.sql.exec("SELECT key, data FROM users")) this.users.set(row.key, JSON.parse(row.data));
      for (const row of this.sql.exec("SELECT no, data FROM rooms")) {
        const r = JSON.parse(row.data);
        r.requests = new Set(r.requests || []);
        r.invited = new Set(r.invited || []);
        try { r.game = r.gameState ? engine.restore(r.gameState) : null; } catch (e) { r.game = null; this.bootError = "restore room " + r.no + ": " + (e && e.stack || e); console.error(e); }
        this.rooms.set(r.no, r);
      }
      const kv = {};
      for (const row of this.sql.exec("SELECT k, v FROM kv")) kv[row.k] = JSON.parse(row.v);
      this.pairWins = new Map(Object.entries(kv.pairWins || {}));
      this.missed = new Set(kv.missed || []);
      for (const row of this.sql.exec("SELECT id, data FROM chats")) this.chats.set(row.id, JSON.parse(row.data));
      try { this.deleteTestAccounts(); } catch (e) { this.bootError = 'deleteTestAccounts: ' + (e && e.stack || e); console.error(e); }
      try {
        const realOwner = [...this.users.entries()].find(([k, u]) => u.name === '\u67EF\u5361\u5947');
        const seedOwner = [...this.users.entries()].find(([k, u]) => u.name === 'YZG754' && String(u.uid) === '1' && u.wins === 100 && u.losses === 0);
        if (realOwner && seedOwner && realOwner[0] !== seedOwner[0]) {
          this.users.delete(seedOwner[0]);
          this.sql.exec('DELETE FROM users WHERE key = ?', seedOwner[0]);
        }
      } catch (e) { this.bootError = 'repairOwner: ' + (e && e.stack || e); console.error(e); }
      try { this.migrateOwnerUid(); } catch (e) { this.bootError = 'migrateOwnerUid: ' + (e && e.stack || e); console.error(e); }
      try { await this.seed(); } catch (e) { this.bootError = 'seed: ' + (e && e.stack || e); console.error(e); }
      for (const [k, u] of this.users) if (String(u.uid) === '1' && u.name !== '\u73C2\u5361\u5947') { u.name = '\u73C2\u5361\u5947'; this.saveUser(k); }
      for (const [k, u] of this.users) if (String(u.uid) === '6') { u.best = Math.min(u.best || 0, u.pts || 0); if ((u.skin || 0) > rankOf(u.best)) u.skin = rankOf(u.best); this.saveUser(k); }
      for (const [k, u] of this.users) if (String(u.uid) === '5') { u.best = Math.max(u.best || 0, RANKS[RANKS.length - 1].pts); u.skin = RANKS.length - 1; this.saveUser(k); }
      for (const [k, u] of this.users) { try { this.assign(k, u); } catch (e) { this.bootError = 'assign ' + k + ': ' + (e && e.stack || e); console.error(e); } }
      try { await this.scheduleAlarm(); } catch (e) { this.bootError = 'scheduleAlarm: ' + (e && e.stack || e); console.error(e); }
      } catch (e) { this.bootError = 'boot: ' + (e && e.stack || e); console.error(e); }
    });
  }
  // UID 重排（主人指令）：YZG754=1、66=2、Li=3、乐子=4，其余现存玩家按注册时间顺延；
  // 新注册从计数器递增（kv nextUid 持久化，删号不回收）。备份先行，引用全迁移。
  migrateOwnerUid() {
    const entries = [...this.users.entries()];
    const target11 = entries.find(([, u]) => String(u.uid) === "11");
    const has9 = entries.some(([, u]) => String(u.uid) === "9");
    if (!target11 || has9) return;
    const map = { "11": "9" };
    let next = 12;
    const kvNext = [...this.sql.exec("SELECT v FROM kv WHERE k = 'nextUid'")];
    const curNext = kvNext.length ? JSON.parse(kvNext[0].v) : 0;
    const finalNext = Math.max(next, curNext, 5);
    if (!Object.keys(map).length) {
      if (curNext !== finalNext) this.sql.exec("INSERT INTO kv (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v", "nextUid", JSON.stringify(finalNext));
      return;
    }
    const targets = new Set(Object.values(map));
    for (const u of this.users.values()) if (targets.has(String(u.uid)) && !(String(u.uid) in map)) return;
    const backup = { at: Date.now(), map, accounts: entries.map(([k, u]) => ({ key: k, name: u.name, uid: u.uid, pts: u.pts, wins: u.wins, losses: u.losses })) };
    this.sql.exec(
      "INSERT INTO kv (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v",
      "backup-uid-reassign-20270102",
      JSON.stringify(backup)
    );
    const swap = (v) => {
      if (typeof v === "string" && v in map) return map[v];
      if (Array.isArray(v)) return v.map(swap);
      if (v && typeof v === "object") {
        const o = {};
        for (const [k, val] of Object.entries(v)) o[k in map ? map[k] : k] = swap(val);
        return o;
      }
      return v;
    };
    for (const [k, u] of this.users) {
      this.users.set(k, swap(u));
      this.saveUser(k);
    }
    for (const [id, list] of [...this.chats]) {
      const nid = id.split("-").map((x) => map[x] || x).join("-");
      if (nid !== id) {
        this.sql.exec("DELETE FROM chats WHERE id = ?", id);
        this.chats.delete(id);
      }
      this.chats.set(nid, swap(list));
      this.saveChat(nid);
    }
    for (const row of [...this.sql.exec("SELECT id, data FROM matches")])
      this.sql.exec("UPDATE matches SET data = ? WHERE id = ?", JSON.stringify(swap(JSON.parse(row.data))), row.id);
    for (const [no, r] of this.rooms) {
      const { game, ...rest } = r;
      const n = swap(rest);
      n.game = game;
      n.requests = new Set(n.requests || []);
      n.invited = new Set(n.invited || []);
      this.rooms.set(no, n);
      this.saveRoom(n);
    }
    this.pairWins = new Map([...this.pairWins].map(([k, v]) => [k.split(">").map((x) => map[x] || x).join(">"), v]));
    this.missed = new Set([...this.missed].map((x) => map[x] || x));
    this.saveKv();
    for (const [oldUid, newUid] of Object.entries(map)) {
      const av = [...this.sql.exec("SELECT data FROM avatars WHERE uid = ?", oldUid)];
      if (av.length) {
        this.sql.exec("INSERT INTO avatars (uid, data) VALUES (?, ?) ON CONFLICT(uid) DO UPDATE SET data = excluded.data", newUid, av[0].data);
        this.sql.exec("DELETE FROM avatars WHERE uid = ?", oldUid);
      }
    }
    this.sql.exec("INSERT INTO kv (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v", "nextUid", JSON.stringify(finalNext));
    try {
      this.sql.exec("INSERT INTO adminlog (at, action, target, detail) VALUES (?, ?, ?, ?)", Date.now(), "uid-reassign", JSON.stringify(map), "\u5907\u4EFD kv:backup-uid-reassign-20270102 nextUid=" + finalNext);
    } catch (e) {
    }
  }
  // 删除测试账号 a/b/yzj754（主人指令）：先快照进 kv 备份，再删账号与好友引用，对局记录保留。
  deleteTestAccounts() {
    const targets = { a: "88313259", b: "30208758", yzj754: "62114338" };
    const gone = [];
    for (const [key, uid] of Object.entries(targets)) {
      const u = this.users.get(key);
      if (u && String(u.uid) === uid) gone.push([key, uid, u]);
    }
    if (!gone.length) return;
    const backup = { at: Date.now(), accounts: gone.map(([key, uid, u]) => ({ key, uid, name: u.name, pts: u.pts, wins: u.wins, losses: u.losses, friends: u.friends || [] })) };
    this.sql.exec(
      "INSERT INTO kv (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v",
      "backup-deleted-accounts-20270102",
      JSON.stringify(backup)
    );
    const uids = new Set(gone.map(([, uid]) => uid));
    for (const [key] of gone) {
      this.users.delete(key);
      this.sql.exec("DELETE FROM users WHERE key = ?", key);
    }
    for (const [k, u] of this.users) {
      let dirty = false;
      for (const f of ["friends", "asks"]) if (u[f]) {
        const n = u[f].filter((x) => !uids.has(String(x)));
        if (n.length !== u[f].length) {
          u[f] = n;
          dirty = true;
        }
      }
      if (u.unread) {
        for (const id of uids) if (id in u.unread) {
          delete u.unread[id];
          dirty = true;
        }
      }
      if (dirty) this.saveUser(k);
    }
    for (const id of [...this.chats.keys()]) {
      if (id.split("-").some((x) => uids.has(x))) {
        this.chats.delete(id);
        this.sql.exec("DELETE FROM chats WHERE id = ?", id);
      }
    }
    for (const uid of uids) this.sql.exec("DELETE FROM avatars WHERE uid = ?", uid);
    try {
      this.sql.exec("INSERT INTO adminlog (at, action, target, detail) VALUES (?, ?, ?, ?)", Date.now(), "delete-accounts", gone.map(([k]) => k).join(","), "\u5907\u4EFD kv:backup-deleted-accounts-20270102");
    } catch (e) {
    }
  }
  // 预置满段位种子账号 a/a、b/b、YZG754/YZG754（绕过注册校验直接落库，密码正常哈希）
  // 已存在的种子账号每次启动都顶回满段位全皮肤（YZG754 另有客户端「自动」优待）
  async seed() {
    const top = RANKS[RANKS.length - 1];
    for (const name of ["YZG754"]) {
      let key = keyOf(name), old = this.users.get(key);
      if (!old && name == "YZG754") {
        for (const [k, u2] of this.users) if (String(u2.uid) === "1") {
          key = k;
          old = u2;
          break;
        }
      }
      if (old) {
        if (true) {
          if (!old.name) old.name = name;
          if (name == "YZG754") {
            old.salt = "983322a88e6c793beedc79835f7113f9";
            old.hash = "5fc4d28c22734a51943461ebcd568038356cecc0790bc8bf7f5658cdb68bdd61";
            old.iter = PBKDF2_ITER;
          } else {
            old.salt = randHex(16);
            old.hash = await pbkdf2(name, old.salt, PBKDF2_ITER);
            old.iter = PBKDF2_ITER;
          }
          old.pts = Math.max(old.pts, top.pts);
          old.best = Math.max(old.best, top.pts);
          old.skin = RANKS.length - 1;
          this.saveUser(key);
        }
        continue;
      }
      const salt = randHex(16);
      const u = {
        name,
        salt: name == "YZG754" ? "983322a88e6c793beedc79835f7113f9" : salt,
        hash: name == "YZG754" ? "5fc4d28c22734a51943461ebcd568038356cecc0790bc8bf7f5658cdb68bdd61" : await pbkdf2(name, salt, PBKDF2_ITER),
        iter: PBKDF2_ITER,
        pts: top.pts,
        best: top.pts,
        skin: RANKS.length - 1,
        wins: 100,
        losses: 0,
        tokens: [],
        created: Date.now(),
        seed: true
      };
      this.users.set(key, u);
      this.saveUser(key);
    }
  }
  // ---- 持久化 ----
  saveUser(key) {
    this.sql.exec(
      "INSERT INTO users (key, data) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET data = excluded.data",
      key,
      JSON.stringify(this.users.get(key))
    );
  }
  saveRoom(r) {
    if (r.game) r.gameState = r.game.serialize();
    const { game, requests, invited, ...rest } = r;
    this.sql.exec(
      "INSERT INTO rooms (no, data) VALUES (?, ?) ON CONFLICT(no) DO UPDATE SET data = excluded.data",
      r.no,
      JSON.stringify({ ...rest, requests: [...requests || []], invited: [...invited || []] })
    );
  }
  deleteRoom(no) {
    this.sql.exec("DELETE FROM rooms WHERE no = ?", no);
  }
  saveKv() {
    const put = (k, v) => this.sql.exec("INSERT INTO kv (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v", k, JSON.stringify(v));
    put("pairWins", Object.fromEntries(this.pairWins));
    put("missed", [...this.missed]);
  }
  // ---- 好友/UID/私聊 ----
  assign(key, u) {
    let dirty = false;
    if (!u.uid) {
      const row = [...this.sql.exec("SELECT v FROM kv WHERE k = 'nextUid'")];
      let n = Math.max(row.length ? JSON.parse(row[0].v) : 5, 5);
      while (this.byUid.has(String(n))) n++;
      u.uid = String(n);
      this.sql.exec("INSERT INTO kv (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v", "nextUid", JSON.stringify(n + 1));
      dirty = true;
    }
    this.byUid.set(u.uid, key);
    if (!u.friends) {
      u.friends = [];
      dirty = true;
    }
    if (!u.asks) {
      u.asks = [];
      dirty = true;
    }
    if (!u.unread) {
      u.unread = {};
      dirty = true;
    }
    if (!u.history) {
      u.history = [];
      dirty = true;
    }
    if (u.av > 0 && (u.av > 7 || u.av - 1 > rankOf(u.best))) {
      u.av = 0;
      dirty = true;
    }
    if (dirty) this.saveUser(key);
  }
  getByUid(uid) {
    const k = this.byUid.get(String(uid));
    return k ? [k, this.users.get(k)] : [];
  }
  pairId(a, b) {
    return a < b ? a + "-" + b : b + "-" + a;
  }
  saveChat(id) {
    this.sql.exec(
      "INSERT INTO chats (id, data) VALUES (?, ?) ON CONFLICT(id) DO UPDATE SET data = excluded.data",
      id,
      JSON.stringify(this.chats.get(id) || [])
    );
  }
  fcard(k, u) {
    const on = !!this.onlineWs(k);
    return { ...face(u), skin: u.skin || 0, seen: on ? 0 : u.seen || 0, uid: u.uid, name: u.name, pts: u.pts, rank: rankOf(u.pts), on };
  }
  fstate(k) {
    if (!this.onlineWs(k)) return "off";
    const r = this.roomOf(k);
    return r ? r.game ? "playing" : "room" : "idle";
  }
  pushFriends(key) {
    const u = this.users.get(key), ws = this.onlineWs(key);
    if (!u || !ws) return;
    this.send(ws, {
      t: "friends",
      list: (u.friends || []).map((id) => {
        const [k, f] = this.getByUid(id);
        return k && { ...this.fcard(k, f), state: this.fstate(k), unread: u.unread[id] || 0 };
      }).filter(Boolean),
      asks: (u.asks || []).map((id) => {
        const [k, f] = this.getByUid(id);
        return k && this.fcard(k, f);
      }).filter(Boolean)
    });
  }
  friendsChanged(key) {
    const u = this.users.get(key);
    if (!u) return;
    for (const id of u.friends || []) {
      const k = this.byUid.get(id);
      if (k && this.onlineWs(k)) this.pushFriends(k);
    }
  }
  befriend(k, u, k2, u2) {
    u.asks = u.asks.filter((x) => x !== u2.uid);
    u2.asks = u2.asks.filter((x) => x !== u.uid);
    if (!u.friends.includes(u2.uid)) u.friends.push(u2.uid);
    if (!u2.friends.includes(u.uid)) u2.friends.push(u.uid);
    this.saveUser(k);
    this.saveUser(k2);
    this.pushFriends(k);
    this.pushFriends(k2);
  }
  // ---- Alarm：回合超时 + 掉线判负 ----
  async scheduleAlarm() {
    let next = Infinity;
    const now = Date.now();
    for (const r of this.rooms.values()) {
      if (r.game && r.deadline) next = Math.min(next, r.deadline);
      for (const t of Object.values(r.grace || {})) next = Math.min(next, t);
    }
    if (next === Infinity) await this.ctx.storage.deleteAlarm();
    else await this.ctx.storage.setAlarm(Math.max(next, now + 100));
  }
  async alarm() {
    const now = Date.now();
    for (const r of [...this.rooms.values()]) {
      for (const [key, t] of Object.entries(r.grace || {})) {
        if (t <= now && !this.onlineWs(key)) {
          delete r.grace[key];
          if (r.game) {
            this.missed.add(key);
            this.saveKv();
          }
          this.leaveRoom(key, "disconnect");
        }
      }
      if (this.rooms.has(r.no) && r.game && r.deadline && r.deadline <= now) this.gameOut(r, r.game.timeout());
    }
    await this.scheduleAlarm();
  }
  // ---- 连接 ----
  onlineWs(key) {
    for (const ws of this.ctx.getWebSockets()) {
      const a = ws.deserializeAttachment();
      if (a && a.key === key) return ws;
    }
    return null;
  }
  send(ws, o) {
    try {
      if (ws) ws.send(JSON.stringify(o));
    } catch (e) {
    }
  }
  sendKey(key, o) {
    this.send(this.onlineWs(key), o);
  }
  info(ws, text) {
    this.send(ws, { t: "info", text });
  }
  err(ws, text) {
    this.send(ws, { t: "err", text });
  }
  roomOf(key) {
    return [...this.rooms.values()].find((r) => r.players.includes(key));
  }
  limited(key, max, ms) {
    const now = Date.now(), a = (this.hits.get(key) || []).filter((t) => now - t < ms);
    if (a.length >= max) {
      this.hits.set(key, a);
      return true;
    }
    a.push(now);
    this.hits.set(key, a);
    return false;
  }
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/admin/")) return this.handleAdmin(request, url);
    const av = /^\/avatar\/(\d{1,8})$/.exec(url.pathname);
    if (av) {
      const rows = [...this.sql.exec("SELECT data FROM avatars WHERE uid = ?", av[1])];
      if (!rows.length) return new Response("not found", { status: 404 });
      const bin = atob(rows[0].data), buf = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
      return new Response(buf, { headers: { "Content-Type": "image/jpeg", "X-Content-Type-Options": "nosniff", "Cache-Control": "public, max-age=31536000", "Access-Control-Allow-Origin": "*" } });
    }
    if (request.headers.get("Upgrade") !== "websocket") return new Response("expected websocket", { status: 426 });
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({
      key: null,
      lobby: false,
      busy: false,
      n: 0,
      win: Date.now(),
      ip: request.headers.get("CF-Connecting-IP") || "local"
    });
    return new Response(null, { status: 101, webSocket: client });
  }
  async webSocketMessage(ws, raw) {
    const c = ws.deserializeAttachment() || { key: null, lobby: false, ip: "local", n: 0, win: Date.now() };
    try {
      if (typeof raw !== "string" || raw.length > 4e4) return ws.close();
      const now = Date.now();
      if (now - c.win > 5e3) {
        c.n = 0;
        c.win = now;
      }
      if (++c.n > 60) return ws.close();
      const m = JSON.parse(raw);
      if (!m || typeof m.t != "string" || raw.length > 4096 && m.t != "avatar") return;
      if (m.t == "ping") {
        ws.serializeAttachment(c);
        return this.send(ws, { t: "pong" });
      }
      if (Object.hasOwn(PUBLIC, m.t)) {
        if (c.key || c.busy) return;
        c.busy = true;
        ws.serializeAttachment(c);
        try {
          await PUBLIC[m.t](this, ws, c, m);
        } finally {
          c.busy = false;
          ws.serializeAttachment(c);
        }
        return;
      }
      ws.serializeAttachment(c);
      if (c.watch) return;
      if (!c.key) return this.send(ws, { t: "relogin" });
      if (Object.hasOwn(HANDLERS, m.t)) HANDLERS[m.t](this, ws, c, m, this.users.get(c.key));
    } catch (e) {
      console.error(e);
    }
  }
  async webSocketClose(ws) {
    const c = ws.deserializeAttachment();
    const key = c && c.key;
    if (!key) return;
    const cur = this.onlineWs(key);
    if (cur && cur !== ws) return;
    const u = this.users.get(key);
    if (u) {
      u.seen = Date.now();
      this.saveUser(key);
    }
    const a = ws.deserializeAttachment();
    if (a) {
      a.key = null;
      ws.serializeAttachment(a);
    }
    this.friendsChanged(key);
    const r = this.roomOf(key);
    if (!r) return;
    r.grace = r.grace || {};
    r.grace[key] = Date.now() + (r.game ? this.GRACE : Math.min(this.GRACE, 2e4));
    this.saveRoom(r);
    this.roomChanged(r);
    await this.scheduleAlarm();
  }
  webSocketError() {
  }
  // ---- 大厅/房间 ----
  roomView(r) {
    const o = r.opts;
    return {
      no: r.no,
      name: o.name,
      auto: o.auto,
      public: o.public,
      ranked: o.ranked,
      approve: o.approve,
      hp: o.hp,
      rule: o.rule,
      gear: o.gear,
      deck: o.deck,
      limit: o.limit,
      playing: !!r.game,
      ready: r.ready,
      hostUid: this.users.get(r.players[0])?.uid,
      host: this.users.get(r.players[0])?.name,
      players: r.players.map((k) => ({ ...badge(this.users.get(k)), on: !!this.onlineWs(k) }))
    };
  }
  lobbyList() {
    return [...this.rooms.values()].filter((r) => r.opts.public).map((r) => this.roomView(r)).sort((a, b) => a.playing - b.playing || a.players.length - b.players.length).slice(0, 100);
  }
  lobbyChanged() {
    const msg = { t: "lobby", rooms: this.lobbyList() };
    for (const ws of this.ctx.getWebSockets()) {
      const a = ws.deserializeAttachment();
      if (a && a.lobby) this.send(ws, msg);
    }
  }
  roomChanged(r) {
    const v = this.roomView(r);
    for (const k of r.players) {
      this.sendKey(k, { t: "room", room: v });
      this.friendsChanged(k);
    }
    this.lobbyChanged();
  }
  parseOpts(o, u) {
    o = o && typeof o == "object" ? o : {};
    const typed = (typeof o.name == "string" ? o.name.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e]/g, "").trim() : "").slice(0, 16);
    const name = typed || u.name + " \u7684\u623F\u95F4";
    const ranked = !!o.ranked, pick = (v, list, d) => list.includes(v) ? v : d, idx = (v, n) => Number.isInteger(v) && v >= 0 && v < n ? v : -1;
    let limit = pick(o.limit, [0, 60, 90], 90);
    if (ranked && !limit) limit = 90;
    return {
      name,
      auto: !typed,
      public: o.public !== false,
      ranked,
      approve: !!o.approve,
      limit,
      hp: ranked ? 60 : pick(o.hp, [40, 60, 90], 60),
      rule: ranked ? -1 : idx(o.rule, engine.info.rules.length),
      gear: ranked ? -1 : idx(o.gear, engine.info.gears.length),
      deck: ranked ? "all" : pick(o.deck, ["all", "basic"], "all")
    };
  }
  newNo() {
    let n;
    do
      n = String(1e5 + crypto.getRandomValues(new Uint32Array(1))[0] % 9e5);
    while (this.rooms.has(n));
    return n;
  }
  joinRoom(r, key) {
    r.players.push(key);
    r.ready = false;
    r.requests.delete(key);
    const ws = this.onlineWs(key);
    if (ws) {
      const a = ws.deserializeAttachment();
      a.lobby = false;
      ws.serializeAttachment(a);
    }
    this.saveRoom(r);
    this.roomChanged(r);
  }
  canJoin(ws, c, r) {
    if (!r) return this.info(ws, "\u623F\u95F4\u4E0D\u5B58\u5728\u6216\u5DF2\u89E3\u6563"), false;
    if (this.roomOf(c.key)) return this.info(ws, "\u4F60\u5DF2\u7ECF\u5728\u4E00\u4E2A\u623F\u95F4\u91CC\u4E86"), false;
    if (r.players.length >= 2) return this.info(ws, "\u623F\u95F4\u5DF2\u6EE1"), false;
    return true;
  }
  leaveRoom(key, reason = "leave") {
    const r = this.roomOf(key);
    if (!r) return;
    if (r.game) this.gameOut(r, r.game.forfeit(r.seats.indexOf(key), reason));
    const wasHost = r.players[0] === key;
    r.players = r.players.filter((k) => k !== key);
    r.ready = false;
    if (r.grace) delete r.grace[key];
    this.sendKey(key, { t: "room", room: null });
    this.friendsChanged(key);
    if (!r.players.length) {
      this.rooms.delete(r.no);
      this.deleteRoom(r.no);
      this.lobbyChanged();
    } else {
      if (wasHost) this.promote(r);
      this.saveRoom(r);
      this.roomChanged(r);
    }
    this.scheduleAlarm();
  }
  // 房主走了：另一位接任，默认房间名跟着换，还没处理的加入请求转给新房主
  promote(r) {
    const k = r.players[0], ws = this.onlineWs(k);
    if (r.opts.auto) r.opts.name = this.users.get(k).name + " \u7684\u623F\u95F4";
    if (!ws) return;
    this.info(ws, "\u623F\u4E3B\u79BB\u5F00\u4E86\uFF0C\u4F60\u73B0\u5728\u662F\u623F\u4E3B");
    for (const q of r.requests) if (this.onlineWs(q)) this.send(ws, { t: "req", from: badge(this.users.get(q)), no: r.no });
  }
  request(ws, c, r) {
    if (!this.canJoin(ws, c, r)) return;
    if (this.limited("req:" + c.key, 6, 3e4)) return this.info(ws, "\u8BF7\u6C42\u592A\u9891\u7E41\uFF0C\u7A0D\u7B49\u4E00\u4E0B");
    const host = this.onlineWs(r.players[0]);
    if (!host) return this.info(ws, "\u623F\u4E3B\u6682\u65F6\u79BB\u7EBF");
    r.requests.add(c.key);
    this.saveRoom(r);
    this.send(host, { t: "req", from: badge(this.users.get(c.key)), no: r.no });
    this.info(ws, "\u5DF2\u5411\u623F\u95F4\u201C" + r.opts.name + "\u201D\u53D1\u9001\u8BF7\u6C42\uFF0C\u7B49\u5BF9\u65B9\u540C\u610F");
  }
  // ---- 对战 ----
  startGame(r) {
    const o = r.opts;
    r.game = engine.createGame({ hp: o.hp, rule: o.rule, gear: o.gear, deck: o.deck });
    r.seats = [...r.players];
    r.turns = -1;
    r.deadline = 0;
    const ev = r.game.start();
    this.gameOut(r, ev);
    this.roomChanged(r);
  }
  personal(ev, seat) {
    return ev.map((e) => e.k == "snap" ? { ...e, p: e.p.map((w, i) => i == seat ? w : { ...w, hand: null }) } : e);
  }
  gameMsg(r, seat, ev, extra) {
    return {
      t: "game",
      you: seat,
      no: r.no,
      players: r.seats.map((k) => badge(this.users.get(k))),
      ranked: r.opts.ranked,
      left: r.deadline ? Math.max(0, r.deadline - Date.now()) : 0,
      ev: this.personal(ev, seat),
      ...extra
    };
  }
  gameOut(r, ev) {
    if (!ev || !r.game) return;
    const g = r.game;
    const anim = ev.reduce((t, e) => t + (e.k == "wait" ? e.ms : e.k == "fly" ? 1200 : 0), 0) * 1.3;
    if (!g.over) {
      if (r.opts.limit) {
        if (g.turns !== r.turns) r.deadline = Date.now() + anim + r.opts.limit * 1e3;
        else r.deadline += anim;
      } else r.deadline = 0;
      r.turns = g.turns;
    }
    r.seats.forEach((k, s) => {
      if (r.players.includes(k)) this.sendKey(k, this.gameMsg(r, s, ev));
    });
    for (const ws of this.ctx.getWebSockets()) { const a = ws.deserializeAttachment(); if (a && a.watch === r.no) this.send(ws, this.gameMsg(r, a.watchSeat || 0, ev)); }
    if (g.over) this.settle(r);
    else this.saveRoom(r);
    this.scheduleAlarm();
  }
  settle(r) {
    const g = r.game, { winner, reason } = g.over;
    const keys = [r.seats[winner], r.seats[1 - winner]], [w, l] = keys.map((k) => this.users.get(k));
    let gain = 0, loss = 0, note = "";
    if (r.opts.ranked) {
      const pair = w.uid + ">" + l.uid + ":" + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10), n = this.pairWins.get(pair) || 0;
      const quick = reason != "ko" && g.turns < 4;
      if (n >= 5) note = "\u4ECA\u5929\u5BF9\u540C\u4E00\u4E2A\u4EBA\u5DF2\u8D62 5 \u6B21\uFF0C\u672C\u5C40\u4E0D\u8BA1\u5206";
      else {
        loss = Math.min(l.pts, 18);
        gain = quick ? 0 : 25 + Math.min(15, Math.max(0, Math.floor((l.pts - w.pts) / 20)));
        this.pairWins.set(pair, n + 1);
        this.saveKv();
        if (quick) note = "\u5BF9\u5C40\u592A\u77ED\u5C31\u7ED3\u675F\uFF0C\u80DC\u65B9\u4E0D\u52A0\u5206";
      }
    } else note = "\u4F11\u95F2\u623F\uFF0C\u4E0D\u8BA1\u6BB5\u4F4D\u5206";
    const results = [[w, gain, true], [l, -loss, false]].map(([u, d, win]) => {
      const before = rankOf(u.best);
      u.pts = Math.max(0, u.pts + d);
      u.best = Math.max(u.best, u.pts);
      win ? u.wins++ : u.losses++;
      const after = rankOf(u.best);
      return { u, win, delta: d, unlocked: after > before ? RANKS.slice(before + 1, after + 1).map((x) => x.skin) : [], profile: profile(u) };
    });
    this.record(r, keys, results, reason);
    keys.forEach((k) => this.saveUser(k));
    keys.forEach((k, i) => {
      delete results[i].u;
      if (r.players.includes(k)) this.sendKey(k, { t: "result", ...results[i], reason, note, ranked: r.opts.ranked });
    });
    r.game = null;
    r.gameState = null;
    r.ready = false;
    r.deadline = 0;
    this.saveRoom(r);
    for (const k of [...r.players]) if (!this.onlineWs(k)) this.leaveRoom(k);
    if (this.rooms.has(r.no)) this.roomChanged(r);
  }
  // ---- 对局记录：永久保留，不设上限，过程详情存 matches 表 ----
  record(r, keys, results, reason) {
    const g = r.game, seats = r.seats;
    const id = Date.now().toString(36) + randHex(4);
    const names = seats.map((k) => this.users.get(k).name), uids = seats.map((k) => this.users.get(k).uid);
    this.sql.exec(
      "INSERT INTO matches (id, data) VALUES (?, ?)",
      id,
      JSON.stringify({ at: Date.now(), winner: g.over.winner, reason, uids, names, log: g.log, stats: g.over.stats })
    );
    results.forEach(({ u, win, delta }, i) => {
      const seat = seats.indexOf(keys[i]), o = this.users.get(seats[1 - seat]);
      u.history = [
        {
          id,
          at: Date.now(),
          win,
          delta,
          ranked: r.opts.ranked,
          reason,
          rounds: g.log.at(-1)?.turn || 1,
          opp: o.name,
          oppUid: o.uid,
          oppSkin: o.skin,
          oppAv: o.av || 0,
          oppPic: o.pic || 0
        },
        ...u.history || []
      ];
    });
  }
  // ---- 后台监控/管理（只读统计 + 封号/踢人/禁言/关房，令牌走 ADMIN_TOKEN secret）----
  logAdmin(action, target, detail) {
    try {
      this.sql.exec(
        "INSERT INTO adminlog (at, action, target, detail) VALUES (?, ?, ?, ?)",
        Date.now(),
        action,
        String(target || ""),
        String(detail || "").slice(0, 200)
      );
      this.sql.exec("DELETE FROM adminlog WHERE id NOT IN (SELECT id FROM adminlog ORDER BY id DESC LIMIT 500)");
    } catch (e) {
      console.error(e);
    }
  }
  disconnectKey(key, text) {
    const ws = this.onlineWs(key);
    if (!ws) return false;
    if (text) this.info(ws, text);
    const u = this.users.get(key);
    if (u) {
      u.seen = Date.now();
      this.saveUser(key);
    }
    const r = this.roomOf(key);
    if (r && r.players.includes(key)) {
      r.grace = r.grace || {};
      r.grace[key] = Date.now() + (r.game ? this.GRACE : Math.min(this.GRACE, 2e4));
      this.saveRoom(r);
      this.roomChanged(r);
      this.scheduleAlarm();
    }
    const a = ws.deserializeAttachment();
    if (a) {
      a.key = null;
      a.lobby = false;
      ws.serializeAttachment(a);
    }
    try {
      ws.close(4001, "admin");
    } catch (e) {
    }
    this.friendsChanged(key);
    return true;
  }
  adminStats() {
    const socks = this.ctx.getWebSockets();
    const onlineKeys = [];
    for (const ws of socks) {
      const a = ws.deserializeAttachment();
      if (a && a.key && !onlineKeys.includes(a.key)) onlineKeys.push(a.key);
    }
    const pub = (k, u) => ({
      name: u.name,
      uid: u.uid,
      pts: u.pts,
      best: u.best,
      wins: u.wins,
      losses: u.losses,
      rank: rankOf(u.pts),
      seen: u.seen || 0,
      created: u.created || 0,
      online: onlineKeys.includes(k),
      banned: !!u.banned,
      muted: !!u.muted,
      state: onlineKeys.includes(k) ? this.fstate(k) : "off",
      room: this.roomOf(k)?.no || null,
      history: (u.history || []).length
    });
    const accounts = [...this.users.entries()].map(([k, u]) => pub(k, u)).sort((a, b) => b.pts - a.pts);
    const matchCount = [...this.sql.exec("SELECT COUNT(*) AS n FROM matches")][0]?.n || 0;
    const recentMatches = [...this.sql.exec("SELECT id, data FROM matches ORDER BY rowid DESC LIMIT 20")].map((row) => {
      let d = {};
      try {
        d = JSON.parse(row.data);
      } catch (e) {
      }
      const at = d.at || parseInt(String(row.id).slice(0, -8), 36) || 0;
      const over = Array.isArray(d.log) ? [...d.log].reverse().find((e) => e && e.t === "over") : null;
      const winner = d.winner ?? over?.winner ?? (Array.isArray(d.stats) && d.stats.length === 2 ? (d.stats[0].hp > 0 && d.stats[1].hp <= 0 ? 0 : d.stats[1].hp > 0 && d.stats[0].hp <= 0 ? 1 : null) : null);
      return { id: row.id, at, names: d.names || [], winner, reason: d.reason || over?.reason || "" };
    });
    const adminLog = [...this.sql.exec("SELECT at, action, target, detail FROM adminlog ORDER BY id DESC LIMIT 50")];
    return {
      ok: true,
      bootError: this.bootError || null,
      at: Date.now(),
      connections: socks.length,
      onlineCount: onlineKeys.length,
      online: accounts.filter((a) => a.online),
      rooms: [...this.rooms.values()].map((r) => ({
        no: r.no,
        name: r.opts.name,
        host: this.users.get(r.players[0])?.name || null,
        players: r.players.map((k) => this.users.get(k)?.name || k),
        count: r.players.length,
        playing: !!r.game,
        ready: !!r.ready,
        public: !!r.opts.public,
        ranked: !!r.opts.ranked
      })),
      accountsTotal: this.users.size,
      bannedCount: accounts.filter((a) => a.banned).length,
      mutedCount: accounts.filter((a) => a.muted).length,
      totalWins: accounts.reduce((s, a) => s + (a.wins || 0), 0),
      totalLosses: accounts.reduce((s, a) => s + (a.losses || 0), 0),
      accounts: accounts.slice(0, 500),
      matches: matchCount,
      recentMatches,
      adminLog
    };
  }
  adminAction(m) {
    const action = m.action, target = typeof m.target == "string" ? m.target.trim() : "";
    const reason = clean(m.reason, 100);
    const fail = (error) => ({ ok: false, error });
    if (action === "closeRoom") {
      const r = this.rooms.get(String(target));
      if (!r) return fail("\u623F\u95F4\u4E0D\u5B58\u5728");
      const players = [...r.players];
      for (const k of players) {
        this.info(this.onlineWs(k), "\u623F\u95F4\u5DF2\u88AB\u7BA1\u7406\u5458\u5173\u95ED");
        this.sendKey(k, { t: "room", room: null });
      }
      this.rooms.delete(r.no);
      this.deleteRoom(r.no);
      for (const k of players) this.friendsChanged(k);
      this.lobbyChanged();
      this.scheduleAlarm();
      this.logAdmin(action, r.no, (r.game ? "\u5BF9\u5C40\u4E2D\u5173\u95ED\uFF0C\u4E0D\u8BA1\u80DC\u8D1F " : "") + reason);
      return { ok: true, msg: "\u623F\u95F4 " + r.no + " \u5DF2\u5173\u95ED" };
    }
    if (!["ban", "unban", "kick", "mute", "unmute"].includes(action)) return fail("\u672A\u77E5\u64CD\u4F5C");
    const key = keyOf(target), u = this.users.get(key);
    if (!u) return fail("\u8D26\u53F7\u4E0D\u5B58\u5728");
    if (String(u.uid) === "1" && ["ban", "kick", "mute"].includes(action)) {
      this.logAdmin(action + ":rejected", u.name, "\u4E3B\u4EBA\u8D26\u53F7\u53D7\u4FDD\u62A4");
      return fail("\u4E3B\u4EBA\u8D26\u53F7\u4E0D\u53EF\u5C01\u7981/\u8E22\u4E0B\u7EBF/\u7981\u8A00");
    }
    if (action === "ban") {
      u.banned = true;
      u.bannedAt = Date.now();
      u.banReason = reason;
      u.tokens = [];
      this.saveUser(key);
      if (this.roomOf(key)) this.leaveRoom(key);
      this.disconnectKey(key, "\u4F60\u7684\u8D26\u53F7\u5DF2\u88AB\u5C01\u7981" + (reason ? "\uFF1A" + reason : ""));
    } else if (action === "unban") {
      delete u.banned;
      delete u.bannedAt;
      delete u.banReason;
      this.saveUser(key);
    } else if (action === "kick") {
      if (!this.disconnectKey(key, "\u4F60\u5DF2\u88AB\u7BA1\u7406\u5458\u8E22\u4E0B\u7EBF")) return fail("\u8BE5\u8D26\u53F7\u4E0D\u5728\u7EBF");
    } else if (action === "mute") {
      u.muted = true;
      this.saveUser(key);
      this.info(this.onlineWs(key), "\u4F60\u5DF2\u88AB\u7981\u8A00" + (reason ? "\uFF1A" + reason : ""));
    } else if (action === "unmute") {
      delete u.muted;
      this.saveUser(key);
      this.info(this.onlineWs(key), "\u7981\u8A00\u5DF2\u89E3\u9664");
    }
    this.logAdmin(action, u.name, reason);
    return { ok: true, msg: { ban: "\u5DF2\u5C01\u53F7 ", unban: "\u5DF2\u89E3\u5C01 ", kick: "\u5DF2\u8E22\u4E0B\u7EBF ", mute: "\u5DF2\u7981\u8A00 ", unmute: "\u5DF2\u89E3\u7981 " }[action] + u.name };
  }
  adminRoom(no) {
    const r = this.rooms.get(String(no));
    if (!r) return { ok: false, error: "room not found" };
    const names = r.players.map((k) => this.users.get(k)?.name || k);
    let game = null;
    try {
      if (r.game) {
        const st = r.game.serialize();
        const G = st.G || {};
        game = {
          turn: G.turn, turns: G.round, acts: G.acts, over: G.over || null,
          flask: G.flask || null,
          players: (G.p || []).map((w, i) => ({ name: names[i] || ("P" + i), hp: w.hp, max: w.max, shield: w.s || 0, hand: (w.hand || []).map((c) => c.k), status: { burn: w.b || 0, poison: w.p || 0, regen: w.r || 0 } })),
          log: (G.log || []).slice(-30)
        };
      }
    } catch (e) { game = { error: String(e && e.message || e) }; }
    return { ok: true, no: r.no, name: r.opts?.name || "", names, playing: !!r.game, ready: !!r.ready, deadline: r.deadline || 0, game };
  }
  async handleAdmin(request, url) {
    const json = (o, status = 200) => new Response(JSON.stringify(o), {
      status,
      headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" }
    });
    const expected = this.env.ADMIN_TOKEN;
    if (!expected) return json({ ok: false, error: "\u540E\u53F0\u672A\u914D\u7F6E ADMIN_TOKEN secret\uFF0C\u8BF7\u5148\u5728 Cloudflare \u540E\u53F0\u7ED9 youyan-shaoping-online-app \u8BBE\u7F6E" }, 503);
    const got = (request.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "") || request.headers.get("X-Admin-Token") || "";
    if (!got || !await tokenEq(got, expected)) {
      const ip = request.headers.get("CF-Connecting-IP") || "local";
      if (this.limited("adminfail:" + ip, 10, 3e5)) return json({ ok: false, error: "\u5C1D\u8BD5\u592A\u591A\u6B21\uFF0C5 \u5206\u949F\u540E\u518D\u8BD5" }, 429);
      return json({ ok: false, error: "\u4EE4\u724C\u4E0D\u5BF9" }, 401);
    }
    if (url.pathname === "/api/admin/stats" && request.method === "GET") return json(this.adminStats());
    if (url.pathname === "/api/admin/room" && request.method === "GET") { const r = this.adminRoom(url.searchParams.get("no") || ""); return json(r, r.ok ? 200 : 404); }
    if (url.pathname === "/api/admin/action" && request.method === "POST") {
      let m;
      try {
        m = await request.json();
      } catch (e) {
        return json({ ok: false, error: "\u8BF7\u6C42\u683C\u5F0F\u4E0D\u5BF9" }, 400);
      }
      const r = this.adminAction(m || {});
      return json(r, r.ok ? 200 : 400);
    }
    return json({ ok: false, error: "not found" }, 404);
  }
  // ---- 认证 ----
  async authed(ws, c, u, key, token) {
    if (u.banned) {
      this.err(ws, "\u8D26\u53F7\u5DF2\u88AB\u5C01\u7981" + (u.banReason ? "\uFF1A" + u.banReason : ""));
      return;
    }
    const old = this.onlineWs(key);
    if (old && old !== ws) {
      this.send(old, { t: "kicked" });
      const a = old.deserializeAttachment();
      a.key = null;
      old.serializeAttachment(a);
      try {
        old.close();
      } catch (e) {
      }
    }
    c.key = key;
    ws.serializeAttachment(c);
    u.seen = Date.now();
    this.saveUser(key);
    this.send(ws, { t: "auth", user: profile(u), token });
    this.pushFriends(key);
    this.friendsChanged(key);
    if (this.missed.delete(key)) {
      this.saveKv();
      this.info(ws, "\u4E0A\u4E00\u5C40\u56E0\u6389\u7EBF\u8D85\u65F6\u5224\u8D1F");
    }
    const r = this.roomOf(key);
    if (r) {
      if (r.grace) delete r.grace[key];
      this.saveRoom(r);
      this.roomChanged(r);
      this.scheduleAlarm();
      if (r.game) {
        const s = r.seats.indexOf(key), log = r.game.log, ev = r.game.resume();
        this.send(ws, this.gameMsg(r, s, ev, { resume: true, log }));
      }
    }
  }
  async issue(u, key) {
    const token = randHex(24);
    u.tokens = [...(u.tokens || []).slice(-4), await sha(token)];
    this.saveUser(key);
    return token;
  }
};
var PUBLIC = {
  async watch(srv, ws, c, m) {
    if (!srv.env.ADMIN_TOKEN || typeof m.token != "string" || !await tokenEq(m.token, srv.env.ADMIN_TOKEN)) return srv.err(ws, "watch token bad");
    const r = srv.rooms.get(String(m.no || ""));
    if (!r || !r.game) return srv.err(ws, "room not playing");
    c.watch = r.no; c.watchSeat = m.seat === 1 ? 1 : 0;
    ws.serializeAttachment(c);
    srv.send(ws, srv.gameMsg(r, c.watchSeat, r.game.resume(), { resume: true, log: r.game.log }));
  },
  async token(srv, ws, c, m) {
    let key = typeof m.name == "string" ? keyOf(m.name) : "", u = srv.users.get(key);
    if (!u && typeof m.name == "string") for (const [k, v] of srv.users) if (v.name === m.name) { key = k; u = v; break; }
    if (u && typeof m.token == "string" && u.tokens.includes(await sha(m.token))) return srv.authed(ws, c, u, key, m.token);
    srv.send(ws, { t: "relogin" });
  },
  async check(srv, ws, c, m) {
    const name = cleanName(m.name) || (m.name === "a" || m.name === "b" ? m.name : null);
    if (!name) return srv.err(ws, "\u540D\u5B57\u8981 2\u201312 \u4E2A\u5B57\uFF0C\u53EA\u80FD\u7528\u6C49\u5B57\u3001\u5047\u540D\u3001\u5B57\u6BCD\u3001\u6570\u5B57\u6216\u4E0B\u5212\u7EBF");
    if (srv.limited("check:" + c.ip, 40, 6e4)) return srv.err(ws, "\u64CD\u4F5C\u592A\u9891\u7E41\uFF0C\u7A0D\u7B49\u4E00\u4E0B");
    const u = srv.users.get(keyOf(name)) || [...srv.users.values()].find((v) => v.name === name);
    srv.send(ws, { t: "name", name: u ? u.name : name, exists: !!u });
  },
  async register(srv, ws, c, m) {
    const name = cleanName(m.name), pw = m.password;
    if (!name) return srv.err(ws, "\u540D\u5B57\u4E0D\u5408\u683C");
    if (typeof pw != "string" || pw.length < 6 || pw.length > 64) return srv.err(ws, "\u5BC6\u7801\u8981 6\u201364 \u4F4D");
    if (srv.limited("reg:" + c.ip, 20, 36e5)) return srv.err(ws, "\u8FD9\u4E2A\u7F51\u7EDC\u6CE8\u518C\u5F97\u592A\u591A\u4E86\uFF0C\u8FC7\u4E00\u4F1A\u518D\u8BD5");
    const key = keyOf(name), salt = randHex(16), hash = await pbkdf2(pw, salt, PBKDF2_ITER);
    if (srv.users.has(key)) return srv.err(ws, "\u8FD9\u4E2A\u540D\u5B57\u521A\u88AB\u522B\u4EBA\u7528\u4E86\uFF0C\u6362\u4E00\u4E2A");
    const u = { name, salt, hash, iter: PBKDF2_ITER, pts: 0, best: 0, skin: 0, wins: 0, losses: 0, tokens: [], created: Date.now() };
    srv.users.set(key, u);
    srv.saveUser(key);
    srv.assign(key, u);
    await srv.authed(ws, c, u, key, await srv.issue(u, key));
  },
  async toy(srv, ws, c, m) {
    const toyId = srv.env.TOY_ID;
    if (!toyId) return srv.err(ws, "Toy \u767B\u5F55\u8FD8\u6CA1\u5F00\u901A\uFF08\u670D\u52A1\u5668\u672A\u914D\u7F6E Toy ID\uFF09");
    if (typeof m.token != "string" || m.token.length > 4096) return srv.err(ws, "Toy \u8EAB\u4EFD\u4EE4\u724C\u4E0D\u5BF9");
    if (srv.limited("toy:" + c.ip, 30, 6e4)) return srv.err(ws, "\u64CD\u4F5C\u592A\u9891\u7E41\uFF0C\u7A0D\u7B49\u4E00\u4E0B");
    let data = null;
    try {
      const r = await fetch("https://api.bilibili.com/x/toy/open/identity/verify?id=" + encodeURIComponent(toyId) + "&token=" + encodeURIComponent(m.token));
      data = (await r.json())?.data;
    } catch (e) {
    }
    if (!data?.valid || !data.toy_open_id) return srv.err(ws, "Toy \u8EAB\u4EFD\u9A8C\u8BC1\u6CA1\u901A\u8FC7\uFF0C\u91CD\u65B0\u8FDB\u4E00\u6B21\u8BD5\u8BD5");
    srv.toyJti ??= /* @__PURE__ */ new Map();
    const now = Date.now();
    for (const [j, t] of srv.toyJti) if (t < now) srv.toyJti.delete(j);
    if (data.jti && srv.toyJti.has(data.jti)) return srv.err(ws, "\u8FD9\u4E2A\u4EE4\u724C\u5DF2\u7ECF\u7528\u8FC7\u4E86\uFF0C\u91CD\u65B0\u8FDB\u4E00\u6B21");
    if (data.jti) srv.toyJti.set(data.jti, now + 9e5);
    const openId = String(data.toy_open_id);
    let key = null, u = null;
    for (const [k, v] of srv.users) if (v.toyOpenId === openId) {
      key = k;
      u = v;
      break;
    }
    const nick = clean(m.nickname, 12).replace(/[^\p{L}\p{N}_]/gu, "") || "\u70E7\u74F6\u73A9\u5BB6";
    const avatar = typeof m.avatar == "string" && /^https:\/\/[\w.-]+\.hdslb\.com\//.test(m.avatar) ? m.avatar.slice(0, 300) : "";
    if (!u) {
      let name = nick.length >= 2 ? nick : nick + "\u73A9\u5BB6";
      for (let i = 2; srv.users.has(keyOf(name)); i++) name = (nick.slice(0, 9) || "\u70E7\u74F6\u73A9\u5BB6") + i;
      key = keyOf(name);
      const salt = randHex(16);
      u = { name, salt, hash: await pbkdf2(randHex(24), salt, PBKDF2_ITER), iter: PBKDF2_ITER, pts: 0, best: 0, skin: 0, wins: 0, losses: 0, tokens: [], created: now, toyOpenId: openId, toyAvatar: avatar };
      srv.users.set(key, u);
      srv.saveUser(key);
      srv.assign(key, u);
    } else if (avatar && avatar !== u.toyAvatar) {
      u.toyAvatar = avatar;
      srv.saveUser(key);
    }
    await srv.authed(ws, c, u, key, await srv.issue(u, key));
  },
  async login(srv, ws, c, m) {
    let key = typeof m.name == "string" ? keyOf(m.name) : "", u = srv.users.get(key); const pw = m.password;
    if (!u && typeof m.name == "string") for (const [k, v] of srv.users) if (v.name === m.name) { key = k; u = v; break; }
    if (!u || typeof pw != "string" || pw.length > 64) return srv.err(ws, "\u540D\u5B57\u6216\u5BC6\u7801\u4E0D\u5BF9");
    const k = "login:" + c.ip + ":" + key;
    if (srv.limited(k, 6, 3e5)) return srv.err(ws, "\u5BC6\u7801\u8BD5\u9519\u592A\u591A\u6B21\uFF0C5 \u5206\u949F\u540E\u518D\u8BD5");
    const h = await pbkdf2(pw, u.salt, u.iter || PBKDF2_ITER);
    if (h !== u.hash) return srv.err(ws, "\u5BC6\u7801\u4E0D\u5BF9");
    srv.hits.delete(k);
    await srv.authed(ws, c, u, key, await srv.issue(u, key));
  }
};
var HANDLERS = {
  rename(srv, ws, c, m, u) {
    const name = cleanName(m.name), old = c.key;
    if (!name) return srv.info(ws, "\u540D\u5B57\u8981 2\u201312 \u4E2A\u5B57\uFF0C\u53EA\u80FD\u7528\u6C49\u5B57\u3001\u5047\u540D\u3001\u5B57\u6BCD\u3001\u6570\u5B57\u6216\u4E0B\u5212\u7EBF");
    if (name == u.name) return;
    if (srv.roomOf(old)) return srv.info(ws, "\u5148\u79BB\u5F00\u623F\u95F4\u518D\u6539\u540D");
    const key = keyOf(name);
    if (key !== old && srv.users.has(key)) return srv.info(ws, "\u8FD9\u4E2A\u540D\u5B57\u5DF2\u7ECF\u6709\u4EBA\u7528\u4E86");
    if (Date.now() < (u.renamed || 0) + RENAME_MS) return srv.info(ws, "\u4E00\u5929\u53EA\u80FD\u6539\u4E00\u6B21\u540D\u5B57");
    srv.users.delete(old);
    srv.users.set(key, u);
    srv.sql.exec("DELETE FROM users WHERE key = ?", old);
    c.key = key;
    ws.serializeAttachment(c);
    u.name = name;
    u.renamed = Date.now();
    for (const r of srv.rooms.values()) {
      r.invited?.delete(old);
      r.requests?.delete(old);
    }
    srv.byUid.set(u.uid, key);
    srv.saveUser(key);
    srv.send(ws, { t: "me", user: profile(u) });
    srv.info(ws, "\u540D\u5B57\u6539\u597D\u4E86");
    srv.pushFriends(key);
    srv.friendsChanged(key);
  },
  avatar(srv, ws, c, m, u) {
    if (srv.limited("av:" + c.key, 10, 6e4)) return srv.info(ws, "\u6362\u5F97\u592A\u52E4\u4E86\uFF0C\u6B47\u4E00\u4E0B");
    if (typeof m.data == "string") {
      const hit = /^data:image\/jpeg;base64,([A-Za-z0-9+/]+=*)$/.exec(m.data);
      let bin = null;
      try {
        bin = hit && atob(hit[1]);
      } catch (e) {
      }
      if (!bin || bin.length > 24e3 || bin.charCodeAt(0) !== 255 || bin.charCodeAt(1) !== 216 || bin.charCodeAt(2) !== 255) return srv.info(ws, "\u56FE\u7247\u683C\u5F0F\u4E0D\u5BF9\u6216\u592A\u5927");
      srv.sql.exec("INSERT INTO avatars (uid, data) VALUES (?, ?) ON CONFLICT(uid) DO UPDATE SET data = excluded.data", u.uid, hit[1]);
      u.av = -1;
      u.pic = Date.now();
    } else if (Number.isInteger(m.i) && m.i >= 0 && m.i <= 7 && m.i - 1 <= rankOf(u.best)) {
      u.av = m.i;
      u.pic = 0;
      srv.sql.exec("DELETE FROM avatars WHERE uid = ?", u.uid);
    } else return;
    srv.saveUser(c.key);
    srv.send(ws, { t: "me", user: profile(u) });
    const r = srv.roomOf(c.key);
    if (r) srv.roomChanged(r);
    srv.friendsChanged(c.key);
  },
  chat(srv, ws, c, m, u) {
    if (u.muted) return srv.info(ws, "\u4F60\u5DF2\u88AB\u7981\u8A00");
    const r = srv.roomOf(c.key);
    if (!r) return;
    const text = Number.isInteger(m.q) ? QUICK[m.q] : clean(m.text, 40);
    if (!text) return;
    if (srv.limited("chat:" + c.key, 5, 8e3)) return srv.info(ws, "\u53D1\u5F97\u592A\u5FEB\u4E86\uFF0C\u6B47\u4E00\u4E0B");
    const at = Date.now();
    for (const k of r.players) srv.sendKey(k, { t: "chat", from: u.name, text, at });
  },
  friends(srv, ws, c) {
    srv.pushFriends(c.key);
  },
  find(srv, ws, c, m, u) {
    if (srv.limited("find:" + c.key, 20, 6e4)) return srv.info(ws, "\u641C\u5F97\u592A\u5FEB\u4E86");
    const q = typeof m.q == "string" ? m.q.trim().slice(0, 12) : "";
    let list = [];
    if (/^\d{1,8}$/.test(q) && srv.byUid.has(q)) list = [srv.byUid.get(q)];
    else if (q.length >= 2) {
      const p = keyOf(q);
      if (srv.users.has(p)) list = [p];
      for (const k of srv.users.keys()) {
        if (list.length >= 10) break;
        if (k !== p && k.startsWith(p)) list.push(k);
      }
    }
    srv.send(ws, { t: "found", q, list: list.filter((k) => k !== c.key).map((k) => ({ ...srv.fcard(k, srv.users.get(k)), friend: u.friends.includes(srv.users.get(k).uid) })) });
  },
  fadd(srv, ws, c, m, u) {
    const [k, f] = srv.getByUid(m.uid);
    if (!k || k === c.key) return srv.info(ws, "\u6CA1\u6709\u627E\u5230\u8FD9\u4E2A\u4EBA");
    if (u.friends.includes(f.uid)) return srv.info(ws, "\u5DF2\u7ECF\u662F\u597D\u53CB\u4E86");
    if (srv.limited("fadd:" + c.key, 10, 6e4)) return srv.info(ws, "\u7533\u8BF7\u53D1\u5F97\u592A\u5FEB\u4E86");
    if (u.friends.length >= 100 || f.friends.length >= 100) return srv.info(ws, "\u597D\u53CB\u6570\u91CF\u5DF2\u6EE1");
    if (u.asks.includes(f.uid)) {
      srv.befriend(c.key, u, k, f);
      return srv.info(ws, "\u4F60\u4EEC\u73B0\u5728\u662F\u597D\u53CB\u4E86");
    }
    if (!f.asks.includes(u.uid)) {
      f.asks = [...f.asks.slice(-49), u.uid];
      srv.saveUser(k);
      srv.pushFriends(k);
      srv.sendKey(k, { t: "fask", from: srv.fcard(c.key, u) });
    }
    srv.info(ws, "\u597D\u53CB\u7533\u8BF7\u5DF2\u53D1\u7ED9 " + f.name);
  },
  freply(srv, ws, c, m, u) {
    const [k, f] = srv.getByUid(m.uid);
    if (!k || !u.asks.includes(f.uid)) return;
    if (!m.ok) {
      u.asks = u.asks.filter((x) => x !== f.uid);
      srv.saveUser(c.key);
      return srv.pushFriends(c.key);
    }
    if (u.friends.length >= 100 || f.friends.length >= 100) return srv.info(ws, "\u597D\u53CB\u6570\u91CF\u5DF2\u6EE1");
    srv.befriend(c.key, u, k, f);
    const o = srv.onlineWs(k);
    if (o) srv.info(o, u.name + " \u540C\u610F\u4E86\u4F60\u7684\u597D\u53CB\u7533\u8BF7");
  },
  fdel(srv, ws, c, m, u) {
    const [k, f] = srv.getByUid(m.uid);
    if (!k || !u.friends.includes(f.uid)) return;
    u.friends = u.friends.filter((x) => x !== f.uid);
    f.friends = f.friends.filter((x) => x !== u.uid);
    delete u.unread[f.uid];
    delete f.unread[u.uid];
    const id = srv.pairId(u.uid, f.uid);
    srv.chats.delete(id);
    srv.sql.exec("DELETE FROM chats WHERE id = ?", id);
    srv.saveUser(c.key);
    srv.saveUser(k);
    srv.pushFriends(c.key);
    srv.pushFriends(k);
  },
  dmopen(srv, ws, c, m, u) {
    const [k, f] = srv.getByUid(m.uid);
    if (!k || !u.friends.includes(f.uid)) return;
    if (u.unread[f.uid]) {
      delete u.unread[f.uid];
      srv.saveUser(c.key);
    }
    srv.send(ws, { t: "history", uid: f.uid, list: srv.chats.get(srv.pairId(u.uid, f.uid)) || [] });
    srv.pushFriends(c.key);
  },
  dm(srv, ws, c, m, u) {
    if (u.muted) return srv.info(ws, "\u4F60\u5DF2\u88AB\u7981\u8A00");
    const [k, f] = srv.getByUid(m.uid);
    if (!k || !u.friends.includes(f.uid)) return srv.info(ws, "\u4F60\u4EEC\u8FD8\u4E0D\u662F\u597D\u53CB");
    const text = clean(m.text, 100);
    if (!text) return;
    if (srv.limited("dm:" + c.key, 8, 8e3)) return srv.info(ws, "\u53D1\u5F97\u592A\u5FEB\u4E86\uFF0C\u6B47\u4E00\u4E0B");
    const msg = { from: u.uid, text, at: Date.now() }, id = srv.pairId(u.uid, f.uid);
    srv.chats.set(id, [...(srv.chats.get(id) || []).slice(1 - 60), msg]);
    srv.saveChat(id);
    srv.send(ws, { t: "dm", uid: f.uid, name: f.name, msg });
    f.unread[u.uid] = Math.min(99, (f.unread[u.uid] || 0) + 1);
    srv.saveUser(k);
    srv.sendKey(k, { t: "dm", uid: u.uid, name: u.name, msg });
    srv.pushFriends(k);
  },
  dmread(srv, ws, c, m, u) {
    if (u.unread[m.uid]) {
      delete u.unread[m.uid];
      srv.saveUser(c.key);
      srv.pushFriends(c.key);
    }
  },
  invite(srv, ws, c, m, u) {
    const r = srv.roomOf(c.key), [k, f] = srv.getByUid(m.uid);
    if (!r) return srv.info(ws, "\u5148\u521B\u5EFA\u6216\u8FDB\u5165\u4E00\u4E2A\u623F\u95F4");
    if (!k || !u.friends.includes(f.uid)) return;
    if (r.game) return srv.info(ws, "\u5BF9\u5C40\u8FDB\u884C\u4E2D");
    if (r.players.length >= 2) return srv.info(ws, "\u623F\u95F4\u5DF2\u6EE1");
    const st = srv.fstate(k);
    if (st == "off") return srv.info(ws, f.name + " \u4E0D\u5728\u7EBF");
    if (st == "playing") return srv.info(ws, f.name + " \u6B63\u5728\u5BF9\u6218");
    if (srv.limited("inv:" + c.key + ":" + k, 1, 1e4)) return srv.info(ws, "\u521A\u9080\u8BF7\u8FC7\u4E86\uFF0C\u7B49\u4E00\u4E0B");
    r.invited = r.invited || /* @__PURE__ */ new Set();
    r.invited.add(k);
    srv.saveRoom(r);
    srv.sendKey(k, { t: "invite", from: srv.fcard(c.key, u), no: r.no, room: r.opts.name, ranked: r.opts.ranked });
    srv.info(ws, "\u5DF2\u9080\u8BF7 " + f.name);
  },
  accept(srv, ws, c, m) {
    const r = srv.rooms.get(String(m.no));
    if (!r || !r.invited || !r.invited.has(c.key)) return srv.info(ws, "\u9080\u8BF7\u5DF2\u5931\u6548");
    if (!r.players.some((k) => srv.onlineWs(k))) return srv.info(ws, "\u623F\u4E3B\u5DF2\u7ECF\u79BB\u5F00");
    if (r.players.length >= 2) return srv.info(ws, "\u623F\u95F4\u5DF2\u6EE1");
    if (srv.roomOf(c.key)) return srv.info(ws, "\u5148\u79BB\u5F00\u5F53\u524D\u623F\u95F4");
    r.invited.delete(c.key);
    srv.joinRoom(r, c.key);
  },
  async logout(srv, ws, c, m, u) {
    const th = await sha(String(m.token));
    u.tokens = u.tokens.filter((t) => t !== th);
    srv.saveUser(c.key);
    const key = c.key;
    srv.leaveRoom(key);
    c.key = null;
    ws.serializeAttachment(c);
    u.seen = Date.now();
    srv.saveUser(key);
    srv.friendsChanged(key);
    srv.send(ws, { t: "relogin" });
  },
  skin(srv, ws, c, m, u) {
    if (!Number.isInteger(m.i) || m.i < 0 || m.i > rankOf(u.best)) return srv.info(ws, "\u8FD9\u4E2A\u76AE\u80A4\u8FD8\u6CA1\u89E3\u9501");
    u.skin = m.i;
    srv.saveUser(c.key);
    srv.send(ws, { t: "me", user: profile(u) });
    const r = srv.roomOf(c.key);
    if (r) srv.roomChanged(r);
    srv.friendsChanged(c.key);
  },
  history(srv, ws, c, m, u) {
    srv.send(ws, { t: "records", list: u.history || [] });
  },
  match(srv, ws, c, m, u) {
    const h = (u.history || []).find((h2) => h2.id === m.id);
    if (!h) return;
    const rows = [...srv.sql.exec("SELECT data FROM matches WHERE id = ?", h.id)];
    if (!rows.length) return srv.info(ws, "\u8FD9\u4E00\u5C40\u7684\u8BE6\u60C5\u627E\u4E0D\u5230\u4E86");
    const d = JSON.parse(rows[0].data);
    srv.send(ws, { t: "match", id: h.id, seat: d.uids.indexOf(u.uid), names: d.names, log: d.log, stats: d.stats });
  },
  lobby(srv, ws, c, m) {
    c.lobby = !!m.on;
    ws.serializeAttachment(c);
    if (c.lobby) srv.send(ws, { t: "lobby", rooms: srv.lobbyList() });
  },
  create(srv, ws, c, m, u) {
    if (srv.roomOf(c.key)) return srv.info(ws, "\u4F60\u5DF2\u7ECF\u5728\u4E00\u4E2A\u623F\u95F4\u91CC\u4E86");
    if (srv.rooms.size >= 500) return srv.info(ws, "\u623F\u95F4\u592A\u591A\u4E86\uFF0C\u7A0D\u540E\u518D\u8BD5");
    const r = { no: srv.newNo(), opts: srv.parseOpts(m.opts, u), players: [], requests: /* @__PURE__ */ new Set(), invited: /* @__PURE__ */ new Set(), ready: false, game: null, gameState: null, grace: {}, seats: [], turns: -1, deadline: 0 };
    srv.rooms.set(r.no, r);
    srv.joinRoom(r, c.key);
  },
  join(srv, ws, c, m) {
    if (srv.limited("join:" + c.key, 20, 6e4)) return srv.info(ws, "\u64CD\u4F5C\u592A\u9891\u7E41");
    const r = srv.rooms.get(String(m.no));
    if (!r) return srv.info(ws, "\u6CA1\u6709\u8FD9\u4E2A\u623F\u95F4\u53F7");
    if (r.opts.approve) return srv.request(ws, c, r);
    if (srv.canJoin(ws, c, r)) srv.joinRoom(r, c.key);
  },
  request(srv, ws, c, m) {
    srv.request(ws, c, srv.rooms.get(String(m.no)));
  },
  reply(srv, ws, c, m) {
    const r = srv.roomOf(c.key);
    if (!r || r.players[0] !== c.key || typeof m.name != "string") return;
    const k = keyOf(m.name);
    if (!r.requests.delete(k)) return;
    srv.saveRoom(r);
    const other = srv.onlineWs(k);
    if (!other) return srv.info(ws, "\u5BF9\u65B9\u5DF2\u7ECF\u79BB\u7EBF");
    if (!m.ok) return srv.info(other, "\u623F\u4E3B\u6CA1\u6709\u540C\u610F\u4F60\u7684\u8BF7\u6C42");
    if (srv.roomOf(k)) return srv.info(ws, "\u5BF9\u65B9\u5DF2\u7ECF\u8FDB\u4E86\u522B\u7684\u623F\u95F4");
    if (r.players.length >= 2) return srv.info(ws, "\u623F\u95F4\u5DF2\u6EE1");
    srv.joinRoom(r, k);
  },
  ready(srv, ws, c, m) {
    const r = srv.roomOf(c.key);
    if (!r || r.game || r.players[1] !== c.key) return;
    r.ready = !!m.on;
    srv.saveRoom(r);
    srv.roomChanged(r);
  },
  start(srv, ws, c) {
    const r = srv.roomOf(c.key);
    if (!r || r.game || r.players[0] !== c.key) return;
    if (r.players.length < 2 || !r.ready) return srv.info(ws, "\u7B49\u5BF9\u624B\u8FDB\u623F\u5E76\u51C6\u5907\u597D");
    if (!r.players.every((k) => srv.onlineWs(k))) return srv.info(ws, "\u5BF9\u624B\u6389\u7EBF\u4E86");
    srv.startGame(r);
  },
  config(srv, ws, c, m, u) {
    const r = srv.roomOf(c.key);
    if (!r || r.players[0] !== c.key) return;
    if (r.game) return srv.info(ws, "\u5BF9\u5C40\u4E2D\u4E0D\u80FD\u6539\u8BBE\u7F6E");
    if (srv.limited("cfg:" + c.key, 10, 3e4)) return srv.info(ws, "\u6539\u5F97\u592A\u9891\u7E41\u4E86\uFF0C\u7A0D\u7B49\u4E00\u4E0B");
    r.opts = srv.parseOpts(m.opts, u);
    r.ready = false;
    srv.saveRoom(r);
    srv.info(ws, "\u623F\u95F4\u8BBE\u7F6E\u5DF2\u66F4\u65B0");
    if (r.players[1]) srv.sendKey(r.players[1], { t: "info", text: "\u623F\u4E3B\u6539\u4E86\u623F\u95F4\u8BBE\u7F6E\uFF0C\u8BF7\u91CD\u65B0\u51C6\u5907" });
    srv.roomChanged(r);
  },
  kick(srv, ws, c) {
    const r = srv.roomOf(c.key);
    if (!r || r.game || r.players[0] !== c.key || !r.players[1]) return;
    const k = r.players[1];
    srv.leaveRoom(k);
    const o = srv.onlineWs(k);
    if (o) srv.info(o, "\u4F60\u88AB\u623F\u4E3B\u8BF7\u51FA\u4E86\u623F\u95F4");
  },
  leave(srv, ws, c) {
    srv.leaveRoom(c.key);
  },
  act(srv, ws, c, m) {
    const r = srv.roomOf(c.key);
    if (!r || !r.game) return srv.send(ws, { t: "nope" });
    const ev = r.game.act(r.seats.indexOf(c.key), m);
    if (ev) srv.gameOut(r, ev);
    else srv.send(ws, { t: "nope" });
  },
  surrender(srv, ws, c) {
    const r = srv.roomOf(c.key);
    if (r && r.game) srv.gameOut(r, r.game.forfeit(r.seats.indexOf(c.key), "surrender"));
  }
};
var ADMIN_PAGE = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>\u5E7D\u7130\u70E7\u74F6 \xB7 \u540E\u53F0\u76D1\u63A7</title><style>
body{font-family:system-ui,sans-serif;background:#14101d;color:#eee;margin:0;padding:16px}
h1{font-size:20px}h2{font-size:16px;margin:22px 0 8px}.cards{display:flex;gap:10px;flex-wrap:wrap}
.card{background:#221a33;border:1px solid #3a2d55;border-radius:10px;padding:12px 16px;min-width:110px}
.card b{font-size:24px;display:block}.card span{color:#b9a8d9;font-size:13px}
table{border-collapse:collapse;width:100%;background:#1d1629}th,td{border:1px solid #33284d;padding:6px 8px;text-align:left;font-size:14px}
button{background:#3a2d55;color:#fff;border:1px solid #5a4785;border-radius:6px;padding:3px 9px;cursor:pointer;margin:1px}
button.danger{background:#6e2434;border-color:#a03a4e}button.confirm{background:#b8860b;border-color:#e0aa20;color:#111}
input{background:#221a33;color:#eee;border:1px solid #5a4785;border-radius:6px;padding:7px 10px}
#err{color:#ff8fa0;white-space:pre-wrap}.muted{color:#b9a8d9}.tag{font-size:12px;border:1px solid #5a4785;border-radius:4px;padding:0 4px}
</style></head><body>
<h1>\u5E7D\u7130\u70E7\u74F6\u8054\u673A\u7248 \xB7 \u540E\u53F0\u76D1\u63A7</h1>
<div id="login"><p>\u8F93\u5165\u7BA1\u7406\u5458\u4EE4\u724C\uFF08ADMIN_TOKEN\uFF0C\u5B58\u5728 Cloudflare secret \u91CC\uFF0C\u9875\u9762\u53EA\u5B58\u672C\u6807\u7B7E\u9875 sessionStorage\uFF09\uFF1A</p>
<input id="tok" type="password" size="42" placeholder="\u7BA1\u7406\u5458\u4EE4\u724C"> <button id="go">\u8FDB\u5165</button></div>
<div id="main" style="display:none">
<p><span id="when" class="muted"></span> <button id="refresh">\u7ACB\u5373\u5237\u65B0</button> <button id="logout">\u9000\u51FA</button>
<span class="muted">\u6BCF 5 \u79D2\u81EA\u52A8\u5237\u65B0\uFF1B\u7BA1\u7406\u64CD\u4F5C\u8981\u70B9\u4E24\u6B21\uFF08\u5148\u70B9\u53D8\u9EC4\uFF0C\u518D\u70B9\u786E\u8BA4\uFF09</span></p>
<div class="cards" id="cards"></div>
<h2>\u5728\u7EBF\u73A9\u5BB6</h2><div id="online"></div>
<h2>\u5F53\u524D\u623F\u95F4</h2><div id="rooms"></div><div id="watch"></div>
<h2>\u5168\u90E8\u8D26\u53F7</h2><p><input id="q" placeholder="\u641C\u540D\u5B57/UID" size="24"></p><div id="accounts"></div>
<h2>\u6700\u8FD1\u5BF9\u5C40</h2><div id="matches"></div>
<h2>\u7BA1\u7406\u64CD\u4F5C\u65E5\u5FD7</h2><div id="log"></div>
</div><p id="err"></p>
<script>
var tok=localStorage.getItem('hxadmin')||'',data=null,timer=null;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function fmt(t){var d=new Date(t);return t&&!isNaN(d)?d.toLocaleString('zh-CN',{hour12:false}):'-'}
function api(path,opt){opt=opt||{};opt.headers={'Authorization':'Bearer '+tok,'Content-Type':'application/json'};
 return fetch(path,opt).then(function(r){return r.json().then(function(j){if(!r.ok||!j.ok)throw new Error(j.error||('HTTP '+r.status));return j})})}
function btn(action,target,label,danger){return '<button data-a="'+action+'" data-t="'+esc(target)+'"'+(danger?' class="danger"':'')+'>'+label+'</button>'}
function acctBtns(a){var s='';
 if(a.online)s+=btn('kick',a.name,'\u8E22\u4E0B\u7EBF');
 s+=a.muted?btn('unmute',a.name,'\u89E3\u7981'):btn('mute',a.name,'\u7981\u8A00');
 s+=a.banned?btn('unban',a.name,'\u89E3\u5C01'):btn('ban',a.name,'\u5C01\u53F7',1);
 return s}
function acctTable(list){if(!list.length)return '<p class="muted">\u65E0</p>';
 var h='<table><tr><th>\u540D\u5B57</th><th>UID</th><th>\u72B6\u6001</th><th>\u79EF\u5206</th><th>\u80DC/\u8D1F</th><th>\u8BB0\u5F55</th><th>\u6700\u540E\u5728\u7EBF</th><th>\u64CD\u4F5C</th></tr>';
 list.forEach(function(a){h+='<tr><td>'+esc(a.name)+(a.banned?' <span class="tag">\u5DF2\u5C01</span>':'')+(a.muted?' <span class="tag">\u7981\u8A00</span>':'')
  +'</td><td>'+esc(a.uid)+'</td><td>'+(a.online?esc(a.state)+(a.room?' \xB7 \u623F '+esc(a.room):''):'\u79BB\u7EBF')
  +'</td><td>'+a.pts+'</td><td>'+a.wins+'/'+a.losses+'</td><td>'+a.history+'</td><td>'+fmt(a.seen)+'</td><td>'+acctBtns(a)+'</td></tr>'});
 return h+'</table>'}
function render(){if(!data)return;var d=data;
 document.getElementById('when').textContent='\u66F4\u65B0\u4E8E '+fmt(d.at);
 var cards=[['\u5728\u7EBF\u8FDE\u63A5',d.connections],['\u5728\u7EBF\u73A9\u5BB6',d.onlineCount],['\u623F\u95F4',d.rooms.length],
  ['\u8D26\u53F7\u603B\u6570',d.accountsTotal],['\u5BF9\u5C40\u8BB0\u5F55',d.matches],['\u5DF2\u5C01/\u7981\u8A00',d.bannedCount+' / '+d.mutedCount],
  ['\u603B\u80DC/\u8D1F',d.totalWins+'/'+d.totalLosses]];
 document.getElementById('cards').innerHTML=cards.map(function(c){return '<div class="card"><b>'+c[1]+'</b><span>'+c[0]+'</span></div>'}).join('');
 document.getElementById('online').innerHTML=acctTable(d.online);
 document.getElementById('rooms').innerHTML=d.rooms.length?'<table><tr><th>\u623F\u53F7</th><th>\u623F\u540D</th><th>\u623F\u4E3B</th><th>\u73A9\u5BB6</th><th>\u72B6\u6001</th><th>\u64CD\u4F5C</th></tr>'
  +d.rooms.map(function(r){return '<tr><td>'+esc(r.no)+'</td><td>'+esc(r.name)+'</td><td>'+esc(r.host)+'</td><td>'+esc(r.players.join('\u3001'))
   +'\uFF08'+r.count+'/2\uFF09</td><td>'+(r.playing?'\u5BF9\u5C40\u4E2D':r.ready?'\u5DF2\u51C6\u5907':'\u7B49\u5F85')+(r.ranked?' \xB7 \u6392\u4F4D':'')+(r.public?'':' \xB7 \u79C1\u5BC6')
   +'</td><td>'+'<button data-watch="'+esc(r.no)+'" data-seat="0">\u89C2\u6218\u623f\u4e3b</button> <button data-watch="'+esc(r.no)+'" data-seat="1">\u89C2\u6218\u5bf9\u624b</button>'+btn('closeRoom',r.no,'\u5173\u95ED\u623F\u95F4',1)+'</td></tr>'}).join('')+'</table>':'<p class="muted">\u65E0\u623F\u95F4</p>';
 var q=document.getElementById('q').value.trim().toLowerCase();
 document.getElementById('accounts').innerHTML=acctTable(d.accounts.filter(function(a){
  return !q||a.name.toLowerCase().indexOf(q)>=0||String(a.uid).indexOf(q)>=0}));
 document.getElementById('matches').innerHTML=d.recentMatches.length?'<table><tr><th>\u65F6\u95F4</th><th>\u5BF9\u9635</th><th>\u80DC\u8005</th></tr>'
  +d.recentMatches.map(function(m){return '<tr><td>'+fmt(m.at)+'</td><td>'+esc(m.names.join(' vs '))+'</td><td>'+(m.winner==null?'—':esc(m.names[m.winner]||'—'))+'</td></tr>'}).join('')+'</table>':'<p class="muted">\u65E0\u8BB0\u5F55</p>';
 document.getElementById('log').innerHTML=d.adminLog.length?'<table><tr><th>\u65F6\u95F4</th><th>\u52A8\u4F5C</th><th>\u76EE\u6807</th><th>\u5907\u6CE8</th></tr>'
  +d.adminLog.map(function(l){return '<tr><td>'+fmt(l.at)+'</td><td>'+esc(l.action)+'</td><td>'+esc(l.target)+'</td><td>'+esc(l.detail)+'</td></tr>'}).join('')+'</table>':'<p class="muted">\u65E0</p>'}
function load(){api('/api/admin/stats').then(function(j){data=j;document.getElementById('err').textContent='';
 document.getElementById('login').style.display='none';document.getElementById('main').style.display='';render();
 if(!timer)timer=setInterval(load,5000)}).catch(function(e){document.getElementById('err').textContent=e.message})}
document.getElementById('go').onclick=function(){tok=document.getElementById('tok').value.trim();
 localStorage.setItem('hxadmin',tok);load()};
document.getElementById('refresh').onclick=load;
document.getElementById('logout').onclick=function(){localStorage.removeItem('hxadmin');location.reload()};
document.getElementById('q').oninput=render;
document.body.addEventListener('click',function(e){var b=e.target.closest('button[data-a]');if(!b)return;
 if(!b.classList.contains('confirm')){b.classList.add('confirm');b.dataset.old=b.textContent;b.textContent='\u786E\u8BA4'+b.dataset.old+'\uFF1F';
  setTimeout(function(){b.classList.remove('confirm');if(b.dataset.old)b.textContent=b.dataset.old},5000);return}
 var action=b.dataset.a,target=b.dataset.t,reason='';
 if(action==='ban'||action==='mute')reason=prompt('\u539F\u56E0\uFF08\u53EF\u7A7A\uFF09\uFF1A','')||'';
 if(action==='ban'&&prompt('\u4E8C\u6B21\u786E\u8BA4\uFF1A\u8F93\u5165\u8981\u5C01\u7684\u8D26\u53F7\u540D')!==target)return;
 if(action==='closeRoom'&&prompt('\u4E8C\u6B21\u786E\u8BA4\uFF1A\u8F93\u5165\u8981\u5173\u95ED\u7684\u623F\u53F7')!==target)return;
 b.disabled=true;
 api('/api/admin/action',{method:'POST',body:JSON.stringify({action:action,target:target,reason:reason})})
  .then(function(j){alert(j.msg);load()}).catch(function(err){alert(err.message);b.disabled=false})});

var watchNo=null,watchTimer=null;
function renderWatch(j){var el=document.getElementById('watch');if(!j||!j.ok){el.innerHTML='<p class="muted">\u623F\u95F4\u5DF2\u5173\u95ED</p>';return}
 var h='<h2>\u89C2\u6218 \u623F '+esc(j.no)+' '+esc(j.names.join(' vs '))+' <button id="watch-stop">\u505C\u6B62\u89C2\u6218</button></h2>';
 if(!j.game)h+='<p class="muted">\u672A\u5F00\u5C40</p>';
 else if(j.game.error)h+='<p id="err">'+esc(j.game.error)+'</p>';
 else{var g=j.game,f=g.flask||{ions:[],ppt:[],gas:[],t:0,p:0};
  h+='<div style="display:flex;gap:16px;align-items:stretch;flex-wrap:wrap">';
  g.players.forEach(function(pl,i){var pct=Math.max(0,Math.min(100,pl.hp/pl.max*100));
   h+='<div style="flex:1;min-width:260px;background:#1d1629;border:2px solid '+(g.turn===i?'#ffd36a':'#33284d')+';border-radius:12px;padding:12px">'
   +'<b style="font-size:18px">'+esc(pl.name)+(g.turn===i?' \u25C0\u884C\u52A8\u4E2D':'')+'</b>'
   +'<div style="height:16px;background:#331;border-radius:8px;margin:8px 0;overflow:hidden"><div style="height:100%;width:'+pct+'%;background:linear-gradient(90deg,#e33,#fa6)"></div></div>'
   +'<div>'+pl.hp+' / '+pl.max+(pl.shield?' \u00B7 \u62A4\u76FE '+pl.shield:'')+'</div>'
   +'<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px">'+pl.hand.map(function(c){return '<span style="background:#f4ecd8;color:#222;border-radius:8px;padding:10px 8px;font-weight:700;min-width:44px;text-align:center">'+esc(c)+'</span>'}).join('')+'</div></div>'});
  h+='</div>';
  h+='<div style="margin-top:16px;background:radial-gradient(ellipse at 50% 80%,#274b5e,#101820);border:1px solid #3a5a6e;border-radius:16px;padding:18px;text-align:center">'
   +'<div style="font-size:42px">\u2697\uFE0F</div><div>\u7B2C '+g.turns+' \u8F6E \u00B7 \u5269\u4F59\u884C\u52A8 '+g.acts+' \u00B7 \u6E29\u5EA6 '+f.t+' \u00B7 \u538B\u5F3A '+f.p+'</div>'
   +'<div style="margin-top:10px">'+(f.ions||[]).map(function(x){return '<span style="display:inline-block;background:#7fd4ff;color:#123;border-radius:99px;padding:4px 10px;margin:3px;font-weight:700">'+esc(x)+'</span>'}).join('')
   +(f.ppt||[]).map(function(x){return '<span style="display:inline-block;background:#d8c9a3;color:#432;border-radius:6px;padding:4px 10px;margin:3px">'+esc(x)+'\u2193</span>'}).join('')
   +(f.gas||[]).map(function(x){return '<span style="display:inline-block;background:#ffffff33;border:1px solid #fff8;border-radius:99px;padding:4px 10px;margin:3px">'+esc(x)+'\u2191</span>'}).join('')+'</div></div>';
  h+='<p class="muted">\u6700\u8FD1: '+esc(g.log.slice(-8).map(function(e){return e.act||''}).filter(Boolean).join(' \u2192 '))+'</p>'}
 el.innerHTML=h;var st=document.getElementById('watch-stop');if(st)st.onclick=stopWatch}
function pollWatch(){if(!watchNo)return;api('/api/admin/room?no='+encodeURIComponent(watchNo)).then(renderWatch).catch(function(e){renderWatch(null)})}
function stopWatch(){watchNo=null;if(watchTimer)clearInterval(watchTimer);watchTimer=null;document.getElementById('watch').innerHTML=''}
document.body.addEventListener('click',function(e){var b=e.target.closest('button[data-watch]');if(!b)return;window.open('/online.html?watch='+encodeURIComponent(b.dataset.watch)+'&seat='+(b.dataset.seat||0)+'#t='+encodeURIComponent(tok),'_blank')});

if(tok)load();
<\/script></body></html>`;
var worker_default = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "GET" && (url.protocol === "http:" || url.hostname === "hx2.slpd.club")) { url.protocol = "https:"; url.hostname = "hx.slpd.club"; return Response.redirect(url.toString(), 302); }
    if (url.pathname === "/health") return new Response("ok");
    if (url.pathname === "/admin") return new Response(ADMIN_PAGE, {
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
        "Referrer-Policy": "no-referrer",
        "Content-Security-Policy": "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'self'"
      }
    });
    if (url.pathname === "/ws" || url.pathname.startsWith("/api/admin/") || /^\/avatar\/\d{1,8}$/.test(url.pathname)) {
      const stub = env.GAME.get(env.GAME.idFromName("main"));
      return stub.fetch(request);
    }
    if (url.pathname === "/" || url.pathname === "/index.html" || url.pathname === "/online.html" || url.pathname === "/online" || url.pathname === "/single.html") {
      const res = await env.ASSETS.fetch(request);
      if (!res.ok) return res;
      let text = await res.text();
      text = text.replace('href="css/online.css"', 'href="css/online.css?v=lr2"').replace('src="js/net.js"', 'src="js/net.js?v=merged1"').replace('src="js/auto.js"', 'src="js/auto.js?v=merged1"').replace('src="js/online/net.js"', 'src="js/online/net.js?v=watch3"').replace('src="js/online/auto.js"', 'src="js/online/auto.js?v=merged1"').replace('src="js/online/config.js"', 'src="js/online/config.js?v=merged1"');
      return new Response(text, { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
    }
    if (url.pathname === "/js/net.js" || url.pathname === "/js/online/net.js") {
      const res = await env.ASSETS.fetch(request);
      if (!res.ok) return res;
      const anchor = '</form>\n<button class="btn big" id="back">\u8FD4\u56DE</button>';
      let text = await res.text();
      if (text.includes(anchor) && !text.includes("admin-btn")) {
        text = text.replace(anchor, `</form>
\${String(user.uid)=='1'?'<button class="btn big" id="admin-btn">\u540E\u53F0\u7BA1\u7406</button>':''}
<button class="btn big" id="back">\u8FD4\u56DE</button>`) + "\ndocument.addEventListener('click',e=>{if(e.target&&e.target.id=='admin-btn')window.open('/admin','_blank')});\n";
      }
      text = text.replace("show('end',`<h1>${win?'\u80DC\u5229':'\u843D\u8D25'}</h1>", "show('end',`<h1>${win?'\u80DC\u5229':'\u843D\u8D25'}</h1><p class=\"sub\">${esc(user.name)} vs ${esc(G.players[1-G.seat].name)} \u00B7 UID ${G.players[1-G.seat].uid}</p>");
      text = text.replace("const canAct=()=>!!G&&!G.over&&myTurn&&!pumping&&!pending;", "const canAct=()=>!!G&&!G.over&&myTurn&&!pumping&&!pending&&!new URLSearchParams(location.search).get('watch');");
      text = text.replace("const send=o=>{if(ws&&ws.readyState==1)", "const send=o=>{if(new URLSearchParams(location.search).get('watch')&&!['watch','ping'].includes(o.t))return false;if(ws&&ws.readyState==1)");
      text = text.replace("ws.onopen=()=>{if(sess)", "ws.onopen=()=>{const watchRoom=new URLSearchParams(location.search).get('watch');if(watchRoom){user={name:'watch',uid:0,pts:0,skin:0,best:0};document.getElementById('ctl').style.display='none';document.getElementById('hand').style.pointerEvents='none';const bk=document.createElement('button');bk.textContent='返回后台';bk.style.cssText='position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:99;padding:8px 18px;border-radius:99px;background:#000a;color:#ffe9b0;border:1px solid #ffe9b066;cursor:pointer';bk.onclick=()=>location.href='/admin';document.body.append(bk);send({t:'watch',no:watchRoom,seat:+new URLSearchParams(location.search).get('seat')||0,token:new URLSearchParams(location.hash.slice(1)).get('t')||localStorage.getItem('hxadmin')||prompt('admin token')||''})}else if(sess)");
      return new Response(text, { headers: { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
    }
    if (url.pathname === "/js/auto.js" || url.pathname === "/js/online/auto.js") {
      const res = await env.ASSETS.fetch(request);
      if (!res.ok) return res;
      let text = await res.text();
      text = text.replaceAll("user.name=='YZG754'", "['1','5'].includes(String(user.uid))").replaceAll("user.name!='YZG754'", "!['1','5'].includes(String(user.uid))").replaceAll("String(user.uid)=='1'", "['1','5'].includes(String(user.uid))").replaceAll("String(user.uid)!='1'", "!['1','5'].includes(String(user.uid))");
      return new Response(text, { headers: { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
    }
    if (url.pathname === "/js/scene.js") {
      const res = await env.ASSETS.fetch(request);
      if (!res.ok) return res;
      let text = await res.text();
      text = text.replace("x0=Math.cos(i*2.4)*i*.2,z0=Math.sin(i*2.4)*i*.2", "x0=Math.cos(i*2.4)*Math.min(i,2)*.16,z0=Math.sin(i*2.4)*Math.min(i,2)*.16").replace("new T.SphereGeometry(.72,32,12,0,6.283,0,1.5708)", "new T.SphereGeometry(.52,32,12,0,6.283,0,1.5708)");
      return new Response(text, { headers: { "Content-Type": "application/javascript; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
    }
    if (url.pathname === "/css/online.css") {
      const res = await env.ASSETS.fetch(request);
      if (!res.ok) return res;
      let text = await res.text();
      text += "@media(orientation:landscape) and (min-width:900px){#me{position:absolute;top:8px;left:8px;right:auto;bottom:auto;width:27%;max-width:340px;z-index:5}#foe{position:absolute;top:8px;right:8px;left:auto;transform:none;width:27%;max-width:340px;z-index:5}#mid{top:150px}}";
      text = text.replace("#hand .card.sel{transform:rotate(var(--a)) translateY(-14px) scale(1.06)}", "#hand .card.sel{transform:rotate(var(--a)) translateY(-14px)}").replace("#hand .card.sel:active{transform:rotate(var(--a)) translateY(-11px) scale(1.035)}", "#hand .card.sel:active{transform:rotate(var(--a)) translateY(-11px)}");
      return new Response(text, { headers: { "Content-Type": "text/css; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } });
    }
    return env.ASSETS.fetch(request);
  }
};
export {
  GameServer,
  worker_default as default
};
