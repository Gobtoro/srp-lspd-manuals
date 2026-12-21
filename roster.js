/* =====================================================================
   roster.js — DATA KONFIGURASI LSPD MANDATORY DEPARTMENT HANDBOOK
   (VERSI STRUKTUR BARU: Staff Officers + Office → Bureau → Division)
   =====================================================================
   FILE INI SATU-SATUNYA YANG PERLU ANDA EDIT untuk memperbarui nama
   anggota, promosi, kendaraan, plat, tanggal berlaku, dan nomor
   Administrative Order. Jangan mengubah file index.html.

   STRUKTUR DATA
   - staffOfficers : 1 tabel tunggal (CoP, Asst. CoP, Deputy CoP, Commander).
   - rosterByOrg   : offices[] → bureaus[] → divisions[] → members[].
     Urutan baris di dalam members[] = urutan tampil di Lampiran A.
   - type divisi   : "Primary Base" | "Specialized Primary" | "Secondary".
   - nameId/nameEn : nama tampilan Office/Bureau/Division untuk bahasa
                     Indonesia / English (otomatis ikut tombol bahasa).

   FIELD SETIAP ANGGOTA
   { rank, callsign, name, role, secondary, vehicle, plate, sub (opsional) }
   - rank      : harus persis salah satu nilai pada RANK_CATEGORY di bawah.
   - callsign  : kunci anggota (jangan diubah untuk jabatan resmi: STAFF-*,
                 CMDR-*, ROBERT-*, XRAY-*, KING-*). Anggota Secondary
                 boleh memakai "—" karena memakai callsign Primary-nya.
   - name      : nama anggota; tulis "Vacant" bila slot kosong.
   - role      : jabatan / peran.
   - secondary : satu Secondary Division anggota (atau "—").
   - vehicle   : "STAFF Vehicle", "SFPD Cruiser", "LSPD Cruiser",
                 "LVPD Cruiser", "Unmarked Vehicle", atau "-".
   - plate     : nomor plat; tulis "Vacant" bila kosong.
   - sub       : (opsional) sub-label di dalam tabel, mis. "C Platoon".

   CARA EDIT / TAMBAH ANGGOTA
   1. Ganti name / plate pada baris yang bersangkutan.
   2. PROMOSI: ubah rank (ejaan harus sama dengan RANK_CATEGORY).
   3. TAMBAH ANGGOTA: salin satu baris { ... } di dalam members[] divisi
      yang tepat, tempel di posisi yang diinginkan, lalu ubah isinya.
      Jangan lupa koma antar baris (kecuali baris terakhir).
   4. PINDAH DIVISI: pindahkan barisnya ke members[] divisi tujuan.
   5. Anggota Secondary Division (ASD, IAD, MRD, LRD, RTD): isi pada
      members[] divisi tersebut (sudah disediakan slot "Vacant").
   6. TANGGAL & NOMOR: ubah meta.effectiveDate dan meta.orderNumber.
   7. Simpan file, lalu muat ulang (refresh) index.html.
   ===================================================================== */

window.LSPD_DATA = {

  /* ---------- METADATA DOKUMEN ---------- */
  meta: {
    version: "1.0 — Resmi",
    effectiveDate: "January 1, 2027",
    orderNumber: "AO/001/2027"
  },

  /* ---------- DAFTAR RANK RESMI (jangan ubah ejaan) ---------- */
  RANK_CATEGORY: {
      "Chief of Police": "staff",
      "Assistant Chief of Police": "staff",
      "Deputy Chief of Police": "staff",
      "Commander": "staff",
      "Captain III": "command",
      "Captain II": "command",
      "Captain I": "command",
      "Lieutenant II": "supervisory",
      "Lieutenant I": "supervisory",
      "Sergeant II": "supervisory",
      "Detective III": "supervisory",
      "Sergeant I": "supervisory",
      "Detective II": "supervisory",
      "Detective I": "field",
      "Police Officer III+1": "field",
      "Police Officer III": "field",
      "Police Officer II": "field",
      "Police Officer I": "field"
  },

  /* ---------- 1. STAFF OFFICERS (1 tabel tunggal) ---------- */
  staffOfficers: [
    { rank: "Chief of Police", callsign: "STAFF-1", name: "Kyle Morgan", role: "Chief of Police", secondary: "—", vehicle: "STAFF Vehicle", plate: "C 0 P" },
    { rank: "Assistant Chief of Police", callsign: "STAFF-2A", name: "Vacant", role: "Assistant Chief — Office of Operations", secondary: "—", vehicle: "STAFF Vehicle", plate: "Vacant" },
    { rank: "Assistant Chief of Police", callsign: "STAFF-2B", name: "Varos Haddad", role: "Assistant Chief — Office of Special Operations", secondary: "—", vehicle: "STAFF Vehicle", plate: "OP230BN" },
    { rank: "Assistant Chief of Police", callsign: "STAFF-2C", name: "Vacant", role: "Assistant Chief — Office of Support Services", secondary: "—", vehicle: "STAFF Vehicle", plate: "Vacant" },
    { rank: "Deputy Chief of Police", callsign: "STAFF-3A", name: "Vacant", role: "CO Operations Bureau", secondary: "—", vehicle: "STAFF Vehicle", plate: "Vacant" },
    { rank: "Deputy Chief of Police", callsign: "STAFF-3B", name: "Vacant", role: "CO CTSO Bureau", secondary: "—", vehicle: "STAFF Vehicle", plate: "Vacant" },
    { rank: "Deputy Chief of Police", callsign: "STAFF-3C", name: "Vacant", role: "CO Detective Bureau", secondary: "—", vehicle: "STAFF Vehicle", plate: "Vacant" },
    { rank: "Deputy Chief of Police", callsign: "STAFF-3D", name: "Vacant", role: "CO Professional Standards Bureau", secondary: "—", vehicle: "STAFF Vehicle", plate: "Vacant" },
    { rank: "Deputy Chief of Police", callsign: "STAFF-3E", name: "Vacant", role: "CO Administrative Service Bureau", secondary: "—", vehicle: "STAFF Vehicle", plate: "Vacant" },
    { rank: "Deputy Chief of Police", callsign: "STAFF-3F", name: "Vacant", role: "CO Training Bureau", secondary: "—", vehicle: "STAFF Vehicle", plate: "Vacant" },
    { rank: "Commander", callsign: "STAFF-4A", name: "Vacant", role: "ACO Operations Bureau", secondary: "—", vehicle: "STAFF Vehicle", plate: "Vacant" },
    { rank: "Commander", callsign: "STAFF-4B", name: "Vacant", role: "ACO CTSO Bureau", secondary: "—", vehicle: "STAFF Vehicle", plate: "Vacant" },
    { rank: "Commander", callsign: "STAFF-4C", name: "Vacant", role: "ACO Detective Bureau", secondary: "—", vehicle: "STAFF Vehicle", plate: "Vacant" },
    { rank: "Commander", callsign: "STAFF-4D", name: "Vacant", role: "ACO Professional Standards Bureau", secondary: "—", vehicle: "STAFF Vehicle", plate: "Vacant" },
    { rank: "Commander", callsign: "STAFF-4E", name: "Vacant", role: "ACO Administrative Service Bureau", secondary: "—", vehicle: "STAFF Vehicle", plate: "Vacant" },
    { rank: "Commander", callsign: "STAFF-4F", name: "Vacant", role: "ACO Training Bureau", secondary: "—", vehicle: "STAFF Vehicle", plate: "Vacant" }
  ],

  /* ---------- 2. ROSTER PER OFFICE → BUREAU → DIVISION ---------- */
  rosterByOrg: [

    /* ===== OFFICE OF OPERATIONS ===== */
    { nameId: "Office of Operations (OO)", nameEn: "Office of Operations (OO)", abbr: "OO", head: "STAFF-2A",
      bureaus: [
        { nameId: "Operations Bureau (OB)", nameEn: "Operations Bureau (OB)", abbr: "OB", co: "STAFF-3A", aco: "STAFF-4A",
          divisions: [
          { nameId: "Vinewood Central Division", nameEn: "Vinewood Central Division", abbr: "VCD", type: "Primary Base", co: "CMDR-1A", aco: "CMDR-2A",
            members: [
              { rank: "Captain I", callsign: "CMDR-1A", name: "Jack Miller", role: "CO Vinewood Central Division", secondary: "—", vehicle: "SFPD Cruiser", plate: "AB284DC" },
              { rank: "Captain I", callsign: "CMDR-2A", name: "Vacant", role: "ACO Vinewood Central Division", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant" },
              { rank: "Lieutenant I", callsign: "1A10", name: "Corazon Morales *", role: "OIC / Watch Commander — Vinewood Central", secondary: "—", vehicle: "SFPD Cruiser", plate: "DK519FA" },
              { rank: "Sergeant I", callsign: "1A20", name: "Vacant", role: "Asst. Watch Commander / Field Supervisor — Vinewood Central", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer III+1", callsign: "1A11", name: "Vacant", role: "SLO / Element Lead — Vinewood Central", secondary: "—", vehicle: "LSPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer III+1", callsign: "1A12", name: "Vacant", role: "SLO / Element Lead — Vinewood Central", secondary: "—", vehicle: "LSPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer III", callsign: "1A13", name: "Vacant", role: "Patrol Officer — Vinewood Central", secondary: "—", vehicle: "LSPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer III", callsign: "1A14", name: "Vacant", role: "Patrol Officer — Vinewood Central", secondary: "—", vehicle: "LSPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer III", callsign: "1A15", name: "Vacant", role: "Patrol Officer — Vinewood Central", secondary: "—", vehicle: "LSPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer II", callsign: "1A16", name: "Baron Muciano", role: "Patrol Officer — Vinewood Central", secondary: "—", vehicle: "LSPD Cruiser", plate: "LZ372BK" },
              { rank: "Police Officer II", callsign: "1A17", name: "Daniel Brooks", role: "Patrol Officer — Vinewood Central", secondary: "—", vehicle: "LSPD Cruiser", plate: "RM192XA" },
              { rank: "Police Officer II", callsign: "1A18", name: "Vito Corleone", role: "Patrol Officer — Vinewood Central", secondary: "—", vehicle: "LSPD Cruiser", plate: "CY617HL" },
              { rank: "Police Officer II", callsign: "1A19", name: "Vacant", role: "Patrol Officer — Vinewood Central", secondary: "—", vehicle: "LSPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer I", callsign: "1J11", name: "Vacant", role: "Probationary Officer — Vinewood Central", secondary: "—", vehicle: "LVPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer I", callsign: "1J12", name: "Vacant", role: "Probationary Officer — Vinewood Central", secondary: "—", vehicle: "LVPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer I", callsign: "1J13", name: "Vacant", role: "Probationary Officer — Vinewood Central", secondary: "—", vehicle: "LVPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer I", callsign: "1J14", name: "Vacant", role: "Probationary Officer — Vinewood Central", secondary: "—", vehicle: "LVPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer I", callsign: "1J15", name: "Vacant", role: "Probationary Officer — Vinewood Central", secondary: "—", vehicle: "LVPD Cruiser", plate: "Vacant" }
            ] },
          { nameId: "Commerce Division", nameEn: "Commerce Division", abbr: "CD", type: "Primary Base", co: "CMDR-1B", aco: "CMDR-2B",
            members: [
              { rank: "Captain III", callsign: "CMDR-1B", name: "Vacant", role: "CO Commerce Division", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant" },
              { rank: "Captain II", callsign: "CMDR-2B", name: "Vacant", role: "ACO Commerce Division", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant" },
              { rank: "Lieutenant I", callsign: "2A10", name: "Vacant", role: "OIC / Watch Commander — Commerce", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant" },
              { rank: "Sergeant I", callsign: "2A20", name: "Vacant", role: "Asst. Watch Commander / Field Supervisor — Commerce", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer III+1", callsign: "2A11", name: "Vacant", role: "SLO / Element Lead — Commerce", secondary: "—", vehicle: "LSPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer III+1", callsign: "2A12", name: "Vacant", role: "SLO / Element Lead — Commerce", secondary: "—", vehicle: "LSPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer III", callsign: "2A13", name: "Vacant", role: "Patrol Officer — Commerce", secondary: "—", vehicle: "LSPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer III", callsign: "2A14", name: "Vacant", role: "Patrol Officer — Commerce", secondary: "—", vehicle: "LSPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer III", callsign: "2A15", name: "Vacant", role: "Patrol Officer — Commerce", secondary: "—", vehicle: "LSPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer II", callsign: "2A16", name: "Vacant", role: "Patrol Officer — Commerce", secondary: "—", vehicle: "LSPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer II", callsign: "2A17", name: "Vacant", role: "Patrol Officer — Commerce", secondary: "—", vehicle: "LSPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer II", callsign: "2A18", name: "Vacant", role: "Patrol Officer — Commerce", secondary: "—", vehicle: "LSPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer II", callsign: "2A19", name: "Vacant", role: "Patrol Officer — Commerce", secondary: "—", vehicle: "LSPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer I", callsign: "2J11", name: "Vacant", role: "Probationary Officer — Commerce", secondary: "—", vehicle: "LVPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer I", callsign: "2J12", name: "Vacant", role: "Probationary Officer — Commerce", secondary: "—", vehicle: "LVPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer I", callsign: "2J13", name: "Vacant", role: "Probationary Officer — Commerce", secondary: "—", vehicle: "LVPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer I", callsign: "2J14", name: "Vacant", role: "Probationary Officer — Commerce", secondary: "—", vehicle: "LVPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer I", callsign: "2J15", name: "Vacant", role: "Probationary Officer — Commerce", secondary: "—", vehicle: "LVPD Cruiser", plate: "Vacant" }
            ] }
          ] }
      ] },

    /* ===== OFFICE OF SPECIAL OPERATIONS ===== */
    { nameId: "Office of Special Operations (OSO)", nameEn: "Office of Special Operations (OSO)", abbr: "OSO", head: "STAFF-2B",
      bureaus: [
        { nameId: "CTSO Bureau (CTSOB)", nameEn: "Counter-Terrorism and Special Operations Bureau (CTSOB)", abbr: "CTSOB", co: "STAFF-3B", aco: "STAFF-4B",
          divisions: [
          { nameId: "Metropolitan Division — C Platoon & D Platoon", nameEn: "Metropolitan Division — C Platoon & D Platoon", abbr: "METRO", type: "Specialized Primary", co: "ROBERT-1", aco: "ROBERT-2",
            members: [
              { rank: "Captain III", callsign: "ROBERT-1", name: "Vacant", role: "CO Metropolitan Division", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant" },
              { rank: "Captain II", callsign: "ROBERT-2", name: "Vacant", role: "ACO Metropolitan Division", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant" },
              { rank: "Lieutenant I", callsign: "C1", name: "Vacant", role: "OIC — Metropolitan C Platoon", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant", sub: "C Platoon" },
              { rank: "Sergeant I", callsign: "C10", name: "Vacant", role: "Field Supervisor — Metropolitan C Platoon", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant", sub: "C Platoon" },
              { rank: "Police Officer III+1", callsign: "C11", name: "Vacant", role: "SLO / Element Lead — C Platoon", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant", sub: "C Platoon" },
              { rank: "Police Officer III+1", callsign: "C12", name: "Vacant", role: "SLO / Element Lead — C Platoon", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant", sub: "C Platoon" },
              { rank: "Police Officer III", callsign: "C13", name: "Vacant", role: "Officer — C Platoon", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant", sub: "C Platoon" },
              { rank: "Police Officer III", callsign: "C14", name: "Vacant", role: "Officer — C Platoon", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant", sub: "C Platoon" },
              { rank: "Police Officer III", callsign: "C15", name: "Vacant", role: "Officer — C Platoon", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant", sub: "C Platoon" },
              { rank: "Police Officer III", callsign: "C16", name: "Vacant", role: "Officer — C Platoon", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant", sub: "C Platoon" },
              { rank: "Police Officer III", callsign: "C17", name: "Vacant", role: "Officer — C Platoon", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant", sub: "C Platoon" },
              { rank: "Police Officer III", callsign: "C18", name: "Vacant", role: "Officer — C Platoon", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant", sub: "C Platoon" },
              { rank: "Police Officer III", callsign: "C19", name: "Vacant", role: "Officer — C Platoon", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant", sub: "C Platoon" },
              { rank: "Lieutenant I", callsign: "D1", name: "Vacant", role: "OIC — Metropolitan D Platoon (SWAT)", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant", sub: "D Platoon" },
              { rank: "Sergeant I", callsign: "D10", name: "Vacant", role: "Field Supervisor — Metropolitan D Platoon", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant", sub: "D Platoon" },
              { rank: "Police Officer III+1", callsign: "D11", name: "Vacant", role: "SLO / Element Lead — D Platoon", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant", sub: "D Platoon" },
              { rank: "Police Officer III+1", callsign: "D12", name: "Vacant", role: "SLO / Element Lead — D Platoon", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant", sub: "D Platoon" },
              { rank: "Police Officer III", callsign: "D13", name: "Vacant", role: "Operator — D Platoon (SWAT)", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant", sub: "D Platoon" },
              { rank: "Police Officer III", callsign: "D14", name: "Vacant", role: "Operator — D Platoon (SWAT)", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant", sub: "D Platoon" },
              { rank: "Police Officer III", callsign: "D15", name: "Vacant", role: "Operator — D Platoon (SWAT)", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant", sub: "D Platoon" },
              { rank: "Police Officer III", callsign: "D16", name: "Vacant", role: "Operator — D Platoon (SWAT)", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant", sub: "D Platoon" },
              { rank: "Police Officer III", callsign: "D17", name: "Vacant", role: "Operator — D Platoon (SWAT)", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant", sub: "D Platoon" },
              { rank: "Police Officer III", callsign: "D18", name: "Vacant", role: "Operator — D Platoon (SWAT)", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant", sub: "D Platoon" },
              { rank: "Police Officer III", callsign: "D19", name: "Vacant", role: "Operator — D Platoon (SWAT)", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant", sub: "D Platoon" }
            ] },
          { nameId: "Air Support Division (ASD)", nameEn: "Air Support Division (ASD)", abbr: "ASD", type: "Secondary", co: "XRAY-1", aco: "XRAY-2",
            members: [
              { rank: "Captain III", callsign: "XRAY-1", name: "Vacant", role: "CO Air Support Division", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant" },
              { rank: "Captain II", callsign: "XRAY-2", name: "Vacant", role: "ACO Air Support Division", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer II", callsign: "—", name: "Vacant", role: "Member — ASD (Secondary)", secondary: "Air Support Division (ASD)", vehicle: "-", plate: "Vacant" },
              { rank: "Police Officer II", callsign: "—", name: "Vacant", role: "Member — ASD (Secondary)", secondary: "Air Support Division (ASD)", vehicle: "-", plate: "Vacant" }
            ] }
          ] },
        { nameId: "Detective Bureau (DB)", nameEn: "Detective Bureau (DB)", abbr: "DB", co: "STAFF-3C", aco: "STAFF-4C",
          divisions: [
          { nameId: "Gang and Narcotics Division (GND)", nameEn: "Gang and Narcotics Division (GND)", abbr: "GND", type: "Specialized Primary", co: "KING-1-GEORGE", aco: "KING-2-GEORGE",
            members: [
              { rank: "Captain III", callsign: "KING-1-GEORGE", name: "Vacant", role: "CO Gang and Narcotics Division", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" },
              { rank: "Captain II", callsign: "KING-2-GEORGE", name: "Vacant", role: "ACO Gang and Narcotics Division", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" },
              { rank: "Lieutenant I", callsign: "G1", name: "Vanessa Roberts *", role: "OIC — Gang and Narcotics Division", secondary: "—", vehicle: "Sultan", plate: "RK867JF" },
              { rank: "Detective III", callsign: "G10", name: "Vacant", role: "DB Supervisor — GND", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" },
              { rank: "Detective II", callsign: "G11", name: "Vacant", role: "Detective — GND", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" },
              { rank: "Detective II", callsign: "G12", name: "Vacant", role: "Detective — GND", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" },
              { rank: "Detective I", callsign: "G13", name: "Vacant", role: "Detective — GND", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" },
              { rank: "Detective I", callsign: "G14", name: "Vacant", role: "Detective — GND", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" },
              { rank: "Detective I", callsign: "G15", name: "Vacant", role: "Detective — GND", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" },
              { rank: "Detective I", callsign: "G16", name: "Vacant", role: "Detective — GND", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" },
              { rank: "Detective I", callsign: "G17", name: "Vacant", role: "Detective — GND", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" },
              { rank: "Detective I", callsign: "G18", name: "Vacant", role: "Detective — GND", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" },
              { rank: "Detective I", callsign: "G19", name: "Vacant", role: "Detective — GND", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" }
            ] },
          { nameId: "Detective Support and Vice Division (DSVD)", nameEn: "Detective Support and Vice Division (DSVD)", abbr: "DSVD", type: "Specialized Primary", co: "KING-1-WILLIAM", aco: "KING-2-WILLIAM",
            members: [
              { rank: "Captain III", callsign: "KING-1-WILLIAM", name: "Vacant", role: "CO Detective Support and Vice Division", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" },
              { rank: "Captain II", callsign: "KING-2-WILLIAM", name: "Vacant", role: "ACO Detective Support and Vice Division", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" },
              { rank: "Lieutenant I", callsign: "W1", name: "Vacant", role: "OIC — Detective Support and Vice Division", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" },
              { rank: "Detective III", callsign: "W10", name: "Vacant", role: "DB Supervisor — DSVD", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" },
              { rank: "Detective II", callsign: "W11", name: "Vacant", role: "Detective — DSVD", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" },
              { rank: "Detective II", callsign: "W12", name: "Vacant", role: "Detective — DSVD", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" },
              { rank: "Detective I", callsign: "W13", name: "Vacant", role: "Detective — DSVD", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" },
              { rank: "Detective I", callsign: "W14", name: "Vacant", role: "Detective — DSVD", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" },
              { rank: "Detective I", callsign: "W15", name: "Vacant", role: "Detective — DSVD", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" },
              { rank: "Detective I", callsign: "W16", name: "Vacant", role: "Detective — DSVD", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" },
              { rank: "Detective I", callsign: "W17", name: "Vacant", role: "Detective — DSVD", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" },
              { rank: "Detective I", callsign: "W18", name: "Vacant", role: "Detective — DSVD", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" },
              { rank: "Detective I", callsign: "W19", name: "Vacant", role: "Detective — DSVD", secondary: "—", vehicle: "Unmarked Vehicle", plate: "Vacant" }
            ] }
          ] }
      ] },

    /* ===== OFFICE OF SUPPORT SERVICES ===== */
    { nameId: "Office of Support Services (OSS)", nameEn: "Office of Support Services (OSS)", abbr: "OSS", head: "STAFF-2C",
      bureaus: [
        { nameId: "Professional Standards Bureau (PSB)", nameEn: "Professional Standards Bureau (PSB)", abbr: "PSB", co: "STAFF-3D", aco: "STAFF-4D",
          divisions: [
          { nameId: "Internal Affairs Division (IAD)", nameEn: "Internal Affairs Division (IAD)", abbr: "IAD", type: "Secondary", co: "CMDR-1C", aco: "CMDR-2C",
            members: [
              { rank: "Captain III", callsign: "CMDR-1C", name: "Vacant", role: "CO Internal Affairs Division", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant" },
              { rank: "Captain II", callsign: "CMDR-2C", name: "Vacant", role: "ACO Internal Affairs Division", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer II", callsign: "—", name: "Vacant", role: "Member — IAD (Secondary)", secondary: "Internal Affairs Division (IAD)", vehicle: "-", plate: "Vacant" },
              { rank: "Police Officer II", callsign: "—", name: "Vacant", role: "Member — IAD (Secondary)", secondary: "Internal Affairs Division (IAD)", vehicle: "-", plate: "Vacant" }
            ] }
          ] },
        { nameId: "Administrative Service Bureau (ASB)", nameEn: "Administrative Service Bureau (ASB)", abbr: "ASB", co: "STAFF-3E", aco: "STAFF-4E",
          divisions: [
          { nameId: "Media Relations Division (MRD)", nameEn: "Media Relations Division (MRD)", abbr: "MRD", type: "Secondary", co: "CMDR-1D", aco: "CMDR-2D",
            members: [
              { rank: "Captain III", callsign: "CMDR-1D", name: "Vacant", role: "CO Media Relations Division", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant" },
              { rank: "Captain II", callsign: "CMDR-2D", name: "Vacant", role: "ACO Media Relations Division", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer II", callsign: "—", name: "Vacant", role: "Member — MRD (Secondary)", secondary: "Media Relations Division (MRD)", vehicle: "-", plate: "Vacant" },
              { rank: "Police Officer II", callsign: "—", name: "Vacant", role: "Member — MRD (Secondary)", secondary: "Media Relations Division (MRD)", vehicle: "-", plate: "Vacant" }
            ] },
          { nameId: "Licensing & Records Division (LRD)", nameEn: "Licensing & Records Division (LRD)", abbr: "LRD", type: "Secondary", co: "CMDR-1E", aco: "CMDR-2E",
            members: [
              { rank: "Captain III", callsign: "CMDR-1E", name: "Vacant", role: "CO Licensing & Records Division", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant" },
              { rank: "Captain II", callsign: "CMDR-2E", name: "Vacant", role: "ACO Licensing & Records Division", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer II", callsign: "—", name: "Vacant", role: "Member — LRD (Secondary)", secondary: "Licensing & Records Division (LRD)", vehicle: "-", plate: "Vacant" },
              { rank: "Police Officer II", callsign: "—", name: "Vacant", role: "Member — LRD (Secondary)", secondary: "Licensing & Records Division (LRD)", vehicle: "-", plate: "Vacant" }
            ] }
          ] },
        { nameId: "Training Bureau (TB)", nameEn: "Training Bureau (TB)", abbr: "TB", co: "STAFF-3F", aco: "STAFF-4F",
          divisions: [
          { nameId: "Recruitment & Training Division (RTD)", nameEn: "Recruitment & Training Division (RTD)", abbr: "RTD", type: "Secondary", co: "CMDR-1F", aco: "CMDR-2F",
            members: [
              { rank: "Captain III", callsign: "CMDR-1F", name: "Vacant", role: "CO Recruitment & Training Division", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant" },
              { rank: "Captain II", callsign: "CMDR-2F", name: "Vacant", role: "ACO Recruitment & Training Division", secondary: "—", vehicle: "SFPD Cruiser", plate: "Vacant" },
              { rank: "Police Officer II", callsign: "—", name: "Vacant", role: "Member — RTD (Secondary)", secondary: "Recruitment & Training Division (RTD)", vehicle: "-", plate: "Vacant" },
              { rank: "Police Officer II", callsign: "—", name: "Vacant", role: "Member — RTD (Secondary)", secondary: "Recruitment & Training Division (RTD)", vehicle: "-", plate: "Vacant" }
            ] }
          ] }
      ] }
  ]
};

/* =====================================================================
   BLOK TURUNAN — JANGAN DIEDIT.
   Membentuk  roster  (daftar datar, untuk pencarian nama via callsign)
   dan  structure  (untuk Bab 3.1) dari data di atas, agar seluruh bab
   lain di index.html tetap bekerja.
   ===================================================================== */
(function (D) {
  var kind = { "Primary Base": "primary-base", "Specialized Primary": "primary-special", "Secondary": "secondary" };
  D.roster = D.staffOfficers.slice();
  D.structure = D.rosterByOrg.map(function (o) {
    return {
      office: o.nameEn, abbr: o.abbr, head: o.head,
      bureaus: o.bureaus.map(function (b) {
        return {
          name: b.nameEn, abbr: b.abbr, co: b.co, aco: b.aco,
          divisions: b.divisions.map(function (d) {
            D.roster = D.roster.concat(d.members);
            return { name: d.nameEn, co: d.co, aco: d.aco, kind: kind[d.type] };
          })
        };
      })
    };
  });
})(window.LSPD_DATA);
