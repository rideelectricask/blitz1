import { useState, useRef } from "react";
import axios from "axios";

const initialForm = {
  driver_name: "",
  area_operasional: "",
  tanggal_operasi: "",
  project: "",
  shift: "",
  unit: {
    odometer_awal: "",
    odometer_akhir: "",
  },
  baterai: {
    awal: "",
    akhir: "",
    jumlah_charging: "",
    lokasi_charging: "",
  },
  kondisi_motor: {
    tarikan: "",
    ada_kendala: "",
    detail_kendala: "",
  },
  downtime: {
    terjadi: "",
    durasi_menit: "",
  },
  foto: {
    odometer: null,
    dashboard_baterai: null,
    motor: null,
  },
  checklist: {
    rem: "",
    ban: "",
    lampu: "",
    suspensi: "",
    dashboard: "",
    sistemKelistrikan: "",
    frameBody: "",
    sistemBaterai: "",
  },
  kendala: {
    teknis: "",
    keluhan_performa: "",
    insiden_kecelakaan: "",
  },
  rating: {
    kenyamananUnit: "",
    akselerasi: "",
    stabilitas: "",
    efisiensiBaterai: "",
    kepuasanOperasional: "",
  },
  rekomendasi: {
    layak_operasional_besok: false,
    perlu_maintenance_ringan: false,
    perlu_maintenance_berat: false,
    perlu_penggantian_unit: false,
    perlu_audit_teknis: false,
  },
};

const kondisiOptions = ["Baik", "Cukup", "Bermasalah"];
const checklistFields = [
  ["rem", "Rem"],
  ["ban", "Ban"],
  ["lampu", "Lampu"],
  ["suspensi", "Suspensi"],
  ["dashboard", "Dashboard"],
  ["sistemKelistrikan", "Sistem Kelistrikan"],
  ["frameBody", "Frame / Body"],
  ["sistemBaterai", "Sistem Baterai"],
];
const ratingFields = [
  ["kenyamananUnit", "Kenyamanan Unit"],
  ["akselerasi", "Akselerasi"],
  ["stabilitas", "Stabilitas"],
  ["efisiensiBaterai", "Efisiensi Baterai"],
  ["kepuasanOperasional", "Kepuasan Operasional"],
];
const rekomendasiFields = [
  ["layak_operasional_besok", "Layak Operasional Besok"],
  ["perlu_maintenance_ringan", "Perlu Maintenance Ringan"],
  ["perlu_maintenance_berat", "Perlu Maintenance Berat"],
  ["perlu_penggantian_unit", "Perlu Penggantian Unit"],
  ["perlu_audit_teknis", "Perlu Audit Teknis"],
];

const toBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export default function RideExperience() {
  const [form, setForm] = useState(initialForm);
  const [previews, setPreviews] = useState({ odometer: null, dashboard_baterai: null, motor: null });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const fotoRefs = {
    odometer: useRef(),
    dashboard_baterai: useRef(),
    motor: useRef(),
  };

  const setNested = (section, key, value) =>
    setForm((prev) => ({ ...prev, [section]: { ...prev[section], [key]: value } }));

  const totalKm = () => {
    const awal = parseFloat(form.unit.odometer_awal);
    const akhir = parseFloat(form.unit.odometer_akhir);
    if (!isNaN(awal) && !isNaN(akhir) && akhir >= awal) return (akhir - awal).toFixed(1);
    return "-";
  };

  const handleFoto = async (key, file) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreviews((p) => ({ ...p, [key]: url }));
    const b64 = await toBase64(file);
    setNested("foto", key, b64);
  };

  const handleSubmit = async () => {
    setLoading(true);
    setMessage(null);
    try {
      await axios.post("/api/ride-experience", form);
      setMessage({ type: "success", text: "Data berhasil disimpan!" });
      setForm(initialForm);
      setPreviews({ odometer: null, dashboard_baterai: null, motor: null });
    } catch (err) {
      setMessage({ type: "error", text: err?.response?.data?.message || "Gagal menyimpan data." });
    } finally {
      setLoading(false);
    }
  };

  const ic = "w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all";
  const lc = "block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5";
  const sc = "bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5";
  const st = "flex items-center gap-2 text-sm font-bold text-gray-800 mb-4 pb-3 border-b border-gray-100";
  const badge = "w-7 h-7 rounded-lg bg-emerald-500 text-white text-xs font-bold flex items-center justify-center flex-shrink-0";

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto py-8 px-4 space-y-5">

        <div className="text-center pb-2">
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-full px-4 py-1.5 mb-3">
            <span className="text-emerald-600 text-xs font-semibold tracking-wide uppercase">Motor Listrik</span>
          </div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Evaluasi Unit Harian</h1>
          <p className="text-sm text-gray-400 mt-1">Isi form ini setiap selesai beroperasi</p>
        </div>

        {message && (
          <div className={`rounded-xl px-4 py-3 text-sm font-medium flex items-center gap-2 ${message.type === "success" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-red-50 text-red-700 border border-red-200"}`}>
            <span>{message.type === "success" ? "✓" : "✕"}</span>
            {message.text}
          </div>
        )}

        <div className={sc}>
          <div className={st}><span className={badge}>i</span> Informasi Operasional</div>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className={lc}>Tanggal</label>
              <input type="date" className={ic} value={form.tanggal_operasi} onChange={(e) => setForm({ ...form, tanggal_operasi: e.target.value })} />
            </div>
            <div className="col-span-2">
              <label className={lc}>Nama Driver</label>
              <input className={ic} placeholder="Masukkan nama lengkap" value={form.driver_name} onChange={(e) => setForm({ ...form, driver_name: e.target.value })} />
            </div>
            <div className="col-span-2">
              <label className={lc}>Area Operasional</label>
              <input className={ic} placeholder="Kota / Zona / Hub" value={form.area_operasional} onChange={(e) => setForm({ ...form, area_operasional: e.target.value })} />
            </div>
            <div>
              <label className={lc}>Project</label>
              <select className={ic} value={form.project} onChange={(e) => setForm({ ...form, project: e.target.value })}>
                <option value="">Pilih Project</option>
                {["JNE", "MUP", "SAP", "Lainnya"].map((p) => <option key={p}>{p}</option>)}
              </select>
            </div>
            <div>
              <label className={lc}>Shift</label>
              <select className={ic} value={form.shift} onChange={(e) => setForm({ ...form, shift: e.target.value })}>
                <option value="">Pilih Shift</option>
                {["Pagi", "Siang", "Malam"].map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className={sc}>
          <div className={st}><span className={badge}>1</span> Odometer</div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={lc}>Odometer Awal (km)</label>
              <input type="number" className={ic} placeholder="0" value={form.unit.odometer_awal} onChange={(e) => setNested("unit", "odometer_awal", e.target.value)} />
            </div>
            <div>
              <label className={lc}>Odometer Akhir (km)</label>
              <input type="number" className={ic} placeholder="0" value={form.unit.odometer_akhir} onChange={(e) => setNested("unit", "odometer_akhir", e.target.value)} />
            </div>
          </div>
          <div className="bg-emerald-50 rounded-xl px-4 py-3 flex items-center justify-between">
            <span className="text-sm text-emerald-700 font-medium">Total KM Hari Ini</span>
            <span className="text-xl font-extrabold text-emerald-600">{totalKm()} km</span>
          </div>
        </div>

        <div className={sc}>
          <div className={st}><span className={badge}>2</span> Baterai</div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={lc}>Baterai Awal (%)</label>
              <input type="number" min="0" max="100" className={ic} placeholder="100" value={form.baterai.awal} onChange={(e) => setNested("baterai", "awal", e.target.value)} />
            </div>
            <div>
              <label className={lc}>Baterai Akhir (%)</label>
              <input type="number" min="0" max="100" className={ic} placeholder="0" value={form.baterai.akhir} onChange={(e) => setNested("baterai", "akhir", e.target.value)} />
            </div>
            <div>
              <label className={lc}>Charging Berapa Kali</label>
              <input type="number" min="0" className={ic} placeholder="0" value={form.baterai.jumlah_charging} onChange={(e) => setNested("baterai", "jumlah_charging", e.target.value)} />
            </div>
            <div>
              <label className={lc}>Lokasi Charging</label>
              <input className={ic} placeholder="Nama lokasi / titik swap" value={form.baterai.lokasi_charging} onChange={(e) => setNested("baterai", "lokasi_charging", e.target.value)} />
            </div>
          </div>
        </div>

        <div className={sc}>
          <div className={st}><span className={badge}>3</span> Kondisi Motor</div>
          <div>
            <label className={lc}>Tarikan Motor</label>
            <div className="flex gap-3">
              {["Normal", "Kurang tenaga"].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setNested("kondisi_motor", "tarikan", opt)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all ${form.kondisi_motor.tarikan === opt ? "bg-emerald-500 text-white border-emerald-500 shadow-sm" : "bg-gray-50 text-gray-600 border-gray-200 hover:border-emerald-300"}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className={lc}>Motor Ada Kendala?</label>
            <div className="flex gap-3">
              {["Tidak", "Ada"].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setNested("kondisi_motor", "ada_kendala", opt)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all ${form.kondisi_motor.ada_kendala === opt ? opt === "Ada" ? "bg-red-500 text-white border-red-500 shadow-sm" : "bg-emerald-500 text-white border-emerald-500 shadow-sm" : "bg-gray-50 text-gray-600 border-gray-200 hover:border-emerald-300"}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
          {form.kondisi_motor.ada_kendala === "Ada" && (
            <div>
              <label className={lc}>Jelaskan Kendala</label>
              <textarea rows={3} className={ic} placeholder="Deskripsikan kendala yang dialami..." value={form.kondisi_motor.detail_kendala} onChange={(e) => setNested("kondisi_motor", "detail_kendala", e.target.value)} />
            </div>
          )}
        </div>

        <div className={sc}>
          <div className={st}><span className={badge}>4</span> Downtime</div>
          <div>
            <label className={lc}>Motor Sempat Tidak Bisa Dipakai?</label>
            <div className="flex gap-3">
              {["Tidak", "Ya"].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setNested("downtime", "terjadi", opt)}
                  className={`flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all ${form.downtime.terjadi === opt ? opt === "Ya" ? "bg-red-500 text-white border-red-500 shadow-sm" : "bg-emerald-500 text-white border-emerald-500 shadow-sm" : "bg-gray-50 text-gray-600 border-gray-200 hover:border-emerald-300"}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
          {form.downtime.terjadi === "Ya" && (
            <div>
              <label className={lc}>Berapa Lama Downtime (menit)</label>
              <input type="number" min="0" className={ic} placeholder="Durasi dalam menit" value={form.downtime.durasi_menit} onChange={(e) => setNested("downtime", "durasi_menit", e.target.value)} />
            </div>
          )}
        </div>

        <div className={sc}>
          <div className={st}><span className={badge}>5</span> Foto Wajib</div>
          <p className="text-xs text-gray-400 -mt-3">Pastikan foto jelas dan terbaca</p>
          <div className="grid grid-cols-3 gap-3">
            {[["odometer", "Foto Odometer"], ["dashboard_baterai", "Foto Dashboard Baterai"], ["motor", "Foto Motor"]].map(([key, label]) => (
              <div key={key} className="space-y-2">
                <label className={lc}>{label}</label>
                <div
                  onClick={() => fotoRefs[key].current.click()}
                  className={`relative aspect-square rounded-xl border-2 border-dashed cursor-pointer overflow-hidden transition-all ${previews[key] ? "border-emerald-300" : "border-gray-200 hover:border-emerald-300 bg-gray-50"}`}
                >
                  {previews[key] ? (
                    <img src={previews[key]} alt={label} className="w-full h-full object-cover" />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
                      <span className="text-2xl">📷</span>
                      <span className="text-xs text-gray-400 text-center px-1">Tap untuk upload</span>
                    </div>
                  )}
                </div>
                <input
                  ref={fotoRefs[key]}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  onChange={(e) => handleFoto(key, e.target.files[0])}
                />
                {previews[key] && (
                  <button
                    type="button"
                    onClick={() => { setPreviews((p) => ({ ...p, [key]: null })); setNested("foto", key, null); }}
                    className="w-full text-xs text-red-400 hover:text-red-600 text-center"
                  >
                    Hapus foto
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className={sc}>
          <div className={st}><span className={badge}>6</span> Checklist Kondisi Unit</div>
          <div className="space-y-3">
            {checklistFields.map(([field, label]) => (
              <div key={field} className="flex items-center justify-between gap-3">
                <span className="text-sm text-gray-700 font-medium w-36 flex-shrink-0">{label}</span>
                <div className="flex gap-2 flex-1 justify-end">
                  {kondisiOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setNested("checklist", field, opt)}
                      className={`px-3 py-1.5 text-xs rounded-lg border font-semibold transition-all ${form.checklist[field] === opt
                        ? opt === "Baik" ? "bg-emerald-500 text-white border-emerald-500"
                        : opt === "Cukup" ? "bg-amber-400 text-white border-amber-400"
                        : "bg-red-500 text-white border-red-500"
                        : "bg-gray-50 text-gray-500 border-gray-200 hover:border-gray-300"}`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={sc}>
          <div className={st}><span className={badge}>7</span> Kendala Tambahan</div>
          <div className="space-y-4">
            {[["teknis", "Kendala Teknis"], ["keluhan_performa", "Keluhan Performa"], ["insiden_kecelakaan", "Insiden Kecelakaan"]].map(([key, label]) => (
              <div key={key}>
                <label className={lc}>{label}</label>
                <textarea rows={2} className={ic} placeholder="Isi jika ada..." value={form.kendala[key]} onChange={(e) => setNested("kendala", key, e.target.value)} />
              </div>
            ))}
          </div>
        </div>

        <div className={sc}>
          <div className={st}><span className={badge}>8</span> Rating Unit (1–5)</div>
          <div className="space-y-4">
            {ratingFields.map(([field, label]) => (
              <div key={field} className="flex items-center justify-between gap-3">
                <span className="text-sm text-gray-700 font-medium flex-1">{label}</span>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setNested("rating", field, n)}
                      className={`w-9 h-9 rounded-lg border text-sm font-bold transition-all ${form.rating[field] === n ? "bg-emerald-500 text-white border-emerald-500 shadow-sm scale-110" : "bg-gray-50 text-gray-400 border-gray-200 hover:border-emerald-300"}`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={sc}>
          <div className={st}><span className={badge}>9</span> Rekomendasi Operasional</div>
          <div className="space-y-3">
            {rekomendasiFields.map(([field, label]) => (
              <label key={field} className="flex items-center gap-3 cursor-pointer select-none p-2 rounded-xl hover:bg-gray-50 transition-colors">
                <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all ${form.rekomendasi[field] ? "bg-emerald-500 border-emerald-500" : "border-gray-300"}`}>
                  {form.rekomendasi[field] && <span className="text-white text-xs">✓</span>}
                </div>
                <input type="checkbox" className="hidden" checked={form.rekomendasi[field]} onChange={(e) => setNested("rekomendasi", field, e.target.checked)} />
                <span className="text-sm text-gray-700">{label}</span>
              </label>
            ))}
          </div>
        </div>

        <button
          type="button"
          disabled={loading}
          onClick={handleSubmit}
          className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 disabled:opacity-50 text-white font-bold text-base transition-all shadow-lg shadow-emerald-200"
        >
          {loading ? "Menyimpan..." : "Simpan Evaluasi"}
        </button>

        <p className="text-center text-xs text-gray-300 pb-4">Data yang dimasukkan bersifat operasional dan tidak mengandung informasi pribadi sensitif</p>
      </div>
    </div>
  );
}