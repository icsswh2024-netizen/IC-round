
    const { useState, useMemo, useRef, useEffect } = React;

    // --- URL สำหรับ Google Script ล่าสุด ---
    const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwocS-saaQbKmfiR4FS2xxSdI2-Jz9RT955K3c5x2uhI1J2Vdz5kOut8lYgalcA8RT3/exec";

    // --- SVG Icons Components ---
    const IconProps = { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" };
    const Activity = ({className}) => <svg className={className} {...IconProps}><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>;
    const Settings = ({className}) => <svg className={className} {...IconProps}><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>;
    const Save = ({className}) => <svg className={className} {...IconProps}><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>;
    const Edit = ({className}) => <svg className={className} {...IconProps}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4Z"/></svg>;
    const Building2 = ({className}) => <svg className={className} {...IconProps}><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>;
    const User = ({className}) => <svg className={className} {...IconProps}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
    const Users = ({className}) => <svg className={className} {...IconProps}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
    const Search = ({className}) => <svg className={className} {...IconProps}><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>;
    const NurseCap = ({className}) => <svg className={className} {...IconProps}><path d="M4 14.5l1-9A2 2 0 0 1 7 4h10a2 2 0 0 1 2 1.5l1 9Z"/><path d="M12 7v4"/><path d="M10 9h4"/></svg>;
    const ChevronDown = ({className}) => <svg className={className} {...IconProps}><path d="m6 9 6 6 6-6"/></svg>;
    const CheckCircle2 = ({className}) => <svg className={className} {...IconProps}><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>;
    const XCircle = ({className}) => <svg className={className} {...IconProps}><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>;
    const MinusCircle = ({className}) => <svg className={className} {...IconProps}><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/></svg>;
    const Calculator = ({className}) => <svg className={className} {...IconProps}><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>;
    const Loader2 = ({className}) => <svg className={`animate-spin ${className}`} {...IconProps}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>;
    const Download = ({className}) => <svg className={className} {...IconProps}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>;
    const FileText = ({className}) => <svg className={className} {...IconProps}><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>;
    const LayoutDashboard = ({className}) => <svg className={className} {...IconProps}><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>;
    const Printer = ({className}) => <svg className={className} {...IconProps}><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>;
    const Clock = ({className}) => <svg className={className} {...IconProps}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
    const Trash2 = ({className}) => <svg className={className} {...IconProps}><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>;
    const AlertTriangle = ({className}) => <svg className={className} {...IconProps}><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" x2="12" y1="9" y2="13"/><line x1="12" x2="12.01" y1="17" y2="17"/></svg>;
    const CloudDownload = ({className}) => <svg className={className} {...IconProps}><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M12 12v9"/><path d="m8 17 4 4 4-4"/></svg>;
    const LogOut = ({className}) => <svg className={className} {...IconProps}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>;
    const PieChart = ({className}) => <svg className={className} {...IconProps}><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>;
    const FilterIcon = ({className}) => <svg className={className} {...IconProps}><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>;
    const RefreshCw = ({className}) => <svg className={className} {...IconProps}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>;

    // --- Custom Popup Modal Component ---
    const CustomPopup = ({ isOpen, title, message, type, onConfirm, onClose }) => {
      if (!isOpen) return null;
      return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#32355c]/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl border-2 border-gray-200 w-full max-w-md overflow-hidden transform transition-all scale-100">
            <div className={`p-6 border-b-2 flex items-center gap-4 ${type === 'error' ? 'bg-[#f1a164]/10 border-[#f1a164]/20' : type === 'confirm' ? 'bg-[#e9c460]/10 border-[#e9c460]/20' : 'bg-[#16bba6]/10 border-[#16bba6]/20'}`}>
              {type === 'error' ? <AlertTriangle className="w-10 h-10 text-[#f1a164]" /> : 
               type === 'confirm' ? <AlertTriangle className="w-10 h-10 text-[#e9c460]" /> : 
               <CheckCircle2 className="w-10 h-10 text-[#16bba6]" />}
              <h3 className={`font-black text-2xl ${type === 'error' ? 'text-red-600' : type === 'confirm' ? 'text-amber-600' : 'text-[#238885]'}`}>
                {title || 'แจ้งเตือน'}
              </h3>
            </div>
            <div className="p-8 text-[#314566] whitespace-pre-wrap text-lg leading-relaxed font-bold">
              {message}
            </div>
            <div className="p-6 bg-gray-50 border-t-2 border-gray-100 flex justify-end gap-4">
              {type === 'confirm' && (
                <button onClick={onClose} className="px-8 py-3.5 rounded-xl font-bold text-[#314566] bg-white border-2 border-gray-300 hover:bg-gray-100 transition-colors shadow-sm text-lg">
                  ยกเลิก
                </button>
              )}
              <button 
                onClick={() => { if (onConfirm) onConfirm(); onClose(); }} 
                className={`px-10 py-3.5 rounded-xl font-black text-white transition-colors shadow-md text-lg ${
                  type === 'error' ? 'bg-red-600 hover:bg-red-700' : 
                  type === 'confirm' ? 'bg-[#e9c460] hover:bg-[#c9a74a]' : 
                  'bg-[#238885] hover:bg-[#16bba6]'
                }`}
              >
                {type === 'confirm' ? 'ยืนยัน' : 'ตกลง'}
              </button>
            </div>
          </div>
        </div>
      );
    };

    // --- Component สำหรับแสดงกล่อง Bundle ---
    const BundleCard = ({ bundleKey, data, config }) => (
      <div className={`pdf-no-break rounded-2xl p-3 border-2 ${config.color} flex flex-col items-center text-center shadow-md print:bg-white print:border-gray-300 print:shadow-none print:text-black flex-1 min-w-[160px] max-w-[200px]`}>
        <div className="h-auto flex flex-col items-center justify-center w-full border-b-2 border-white/30 pb-3 mb-3 print:border-gray-200">
          <span className="text-4xl font-black mb-0 leading-none text-white print:text-slate-800">{bundleKey}</span>
          <span className="text-sm font-bold leading-tight break-words whitespace-normal mt-2 text-center text-white/90 print:text-slate-600">{config.label}</span>
          <span className="text-xs font-bold mt-2 bg-black/20 px-3 py-1 rounded-full w-full max-w-[95%] truncate text-center text-white border border-white/10 print:bg-gray-50 print:text-slate-500 print:border-gray-200" title={config.items.join(', ')}>ข้อ: {config.items.join(', ')}</span>
        </div>
        <div className="w-full bg-black/10 rounded-xl p-3 border border-white/10 flex flex-col items-center shadow-inner print:bg-gray-50 print:border-gray-100">
          <span className="block text-4xl font-black text-white leading-none print:text-[#238885]">{fmtPct(data?.percent || 0)}%</span>
          <span className="block text-xs font-bold text-white/80 mt-2 print:text-slate-500">ผ่าน: {data?.earned || 0}/{data?.total || 0}</span>
          <div className="w-full bg-black/20 rounded-lg px-2 py-1.5 border border-white/20 mt-3 print:bg-[#f1a164]/10 print:border-[#f1a164]/30">
             <span className="block text-xs font-bold text-white text-center print:text-[#c2651b]">ส่วนที่เหลือ: {100 - (parseInt(data?.percent) || 0)}%</span>
          </div>
        </div>
      </div>
    );

    // --- Data Constants ---
    const OPD_LIST = ["OPD1", "OPD2", "SMC", "Eye", "ENT", "ER", "HD", "CAPD", "Scop", "อื่นๆ"];
    const IPD_LIST = ["FMW", "MMW", "FSW", "MSW", "OBG", "ICU", "NICU", "PED", "PW1", "PW2", "PW3", "PW4", "PW 5", "OPR", "Ane", "SU", "อื่นๆ"];
    const SERVICE_DEPT_LIST = ["ห้อง Lab", "ทันตกรรม", "X-ray", "เวชกรรมฟื้นฟู", "อาชีวเวชกรรม", "เวชกรรมสังคม", "อื่นๆ"];
    
    const FALLBACK_ASSESSOR_LIST = [
      "อื่นๆ",
      "นางสาวอภันตรี กองทอง", "นางสาวสุรีพร ดวงสุวรรณ์", "นางบุปผา เพ็ชรหมอง", "นางสาวณัฏฐศศิ มั่นประสงค์",
      "นางสุภาดา สนทิม", "นางสาวสุวรัตน์ ภู่เพ็ง", "นางมนัสนันท์ แดงพัฒน์", "นางสาวสุรีรัตน์ กลิ่นไม้",
      "นางสาวศศิธร ศรีสุขศิริพันธ์", "นางสาววรรณราย อารีย์", "นางศิริลักษณ์ โสตถิถาวร", "นางรวิวรรณ ปานบุตร",
      "นางกัลยา พุฒฤทธิ์", "นางสาวกัณฑิมา ดาระอินทร์", "นายชูศักดิ์ ทัพพ์หสิริพงษ์", "นายธนัญชกร เชยวัตกะ",
      "นางสาวกาญจนา แมลงภู่", "นางสาวบุญญรัตน์ รัตนประภา", "นายพลัฏฐ์ ประสมรัศมี", "นางสาวนงนุช นนทประสาท",
      "นางรัตติกาล รัชบุตร", "นางดนยา อินทะวงษ์", "นางสาววันเพ็ญ พุ่มเกตุ", "นางสาวนิภาพร จงหาญ",
      "นางแววตา วงเวียน", "นางสาววราภรณ์ เนื่องกันทา", "นางสาวศิริลักษณ์ เกิดที่สุด", "นางสาวปาริฉัตร แนมบาง",
      "นางสาวปรียา ชูจันทร์", "นางลลิตา คล้ายแก้ว", "นางสาวเกศยา มั่งมี", "นางสาวพิมพ์สุภา มั่นคง",
      "นางสุภาพร พยัคฆภาพ", "นางทัศศินา มีศรี", "นางสาวศิริวรรณ นาคคุ้ม", "นางสาวกัลยา ศุทธกิจไพบูลย์",
      "นางเรณู เที่ยวนา", "นางสาวสาวิตรี จันทร์ศรี", "นางธัญญารัตน์ เด่นดวง", "นางสาวกิษดาภร จันทร์สุก",
      "นางสาวสำราญ จงรักษ์", "นางระอองดาว ยุบล", "นางสาวอัจฉรา บุญเทียน", "นางสาวดลนภัส บริบูรณ์",
      "นางเพชรรัตน์ ธีปะนะ", "นางสาววราภรณ์ นิลบุตร", "นางสาวหทัยชนก ขัดสาย", "นางสาวสมิตตรา ไขแจ้ง",
      "นางสาวพัทธยา เทพจันทร์", "นางนภาพร บุญโหล"
    ];

    const EVALUATEE_ROLES = ["พยาบาลวิชาชีพ", "ผู้ช่วยพยาบาล", "พนักงานช่วยเหลือคนไข้", "พนักงานช่วยการพยาบาล", "คนงาน", "พนักงานทำความสะอาด", "นักกายภาพบำบัด", "นักกิจกรรมบำบัด", "ผู้ช่วยนักกายภาพบำบัด", "อื่นๆ"];

    // --- Palette Configuration ---
    const CAUTI_BUNDLE_MAPPING = {
      H: { label: "Hand hygiene", th: "ทำความสะอาดมือ", items: ["1.2", "1.3"], color: "bg-[#314566] border-[#314566] text-white" },
      A: { label: "Avoid unnecessary", th: "หลีกเลี่ยงการใส่สายสวน", items: ["1.1"], color: "bg-[#238885] border-[#238885] text-white" },
      R: { label: "Review daily", th: "ทบทวนข้อบ่งชี้ทุกวัน", items: ["1.1"], color: "bg-[#8ab278] border-[#8ab278] text-white" },
      M: { label: "Maintain based on rec.", th: "ดูแลตามมาตรฐาน", items: ["1.4", "1.5", "1.6", "1.8", "1.9", "1.11"], color: "bg-[#f1a164] border-[#f1a164] text-white" }
    };

    const VAP_BUNDLE_MAPPING = {
      W: { label: "Wean", th: "ประเมินการถอดท่อฯ", items: ["2.12"], color: "bg-[#285c6c] border-[#285c6c] text-white" },
      H: { label: "Hand hygiene", th: "ทำความสะอาดมือ", items: ["1.1", "1.2", "1.3", "1.4", "2.1", "2.9", "4.1", "4.2"], color: "bg-[#314566] border-[#314566] text-white" },
      A: { label: "Aspiration Prec.", th: "ป้องกันการสำลัก", items: ["1.7", "1.10", "2.5", "3.2", "3.6", "4.9"], color: "bg-[#e9c460] border-[#e9c460] text-white" },
      P: { label: "Prevent Contam.", th: "ป้องกันการปนเปื้อน", items: ["2.4", "4.8", "4.13", "4.14", "4.16"], color: "bg-[#f1a164] border-[#f1a164] text-white" },
      O: { label: "Oral care", th: "ทำความสะอาดช่องปาก", items: ["1.6"], color: "bg-[#8ab278] border-[#8ab278] text-white" }
    };

    const MDRO_BUNDLE_MAPPING = {
      C: { label: "Communication", th: "การสื่อสาร", items: ["1.2", "3.1", "7.3"], color: "bg-[#f1a164] border-[#f1a164] text-white" },
      H: { label: "Hand hygiene", th: "ทำความสะอาดมือ", items: ["3.5", "3.9"], color: "bg-[#16bba6] border-[#16bba6] text-white" },
      I: { label: "Isolation Prec.", th: "แยกผู้ป่วยและอุปกรณ์", items: ["2.1", "2.2", "3.2", "3.4"], color: "bg-[#32355c] border-[#32355c] text-white" },
      P: { label: "Policy & Protect.", th: "นโยบายและอุปกรณ์ป้องกัน", items: ["1.5", "3.6", "3.7", "3.8", "7.4"], color: "bg-[#e9c460] border-[#e9c460] text-white" },
      E: { label: "Environ. & Edu.", th: "สิ่งแวดล้อมและให้ความรู้", items: ["1.3", "3.11", "5.4", "5.5", "5.6", "5.7"], color: "bg-[#8ab278] border-[#8ab278] text-white" }
    };

    // MDRO (ธรรมดา) — ฟอร์มชื่อ "MDRO" ข้อ 1–23: ใช้ Bundle ชุดเดียวกับ MDROcontorl (C/H/I/P/E)
    //   คีย์/ชื่อ/สี เหมือน MDRO_BUNDLE_MAPPING ทุกอย่าง ต่างแค่จับข้อ 1–23 เข้ากลุ่มตามความหมาย
    const MDRO_NORMAL_BUNDLE_MAPPING = {
      C: { label: "Communication", th: "การสื่อสาร", items: ["2", "3", "6", "17", "18"], color: "bg-[#f1a164] border-[#f1a164] text-white" },
      H: { label: "Hand hygiene", th: "ทำความสะอาดมือ", items: ["4", "5", "9"], color: "bg-[#16bba6] border-[#16bba6] text-white" },
      I: { label: "Isolation Prec.", th: "แยกผู้ป่วยและอุปกรณ์", items: ["1", "7", "8", "13"], color: "bg-[#32355c] border-[#32355c] text-white" },
      P: { label: "Policy & Protect.", th: "นโยบายและอุปกรณ์ป้องกัน", items: ["10", "11", "12"], color: "bg-[#e9c460] border-[#e9c460] text-white" },
      E: { label: "Environ. & Edu.", th: "สิ่งแวดล้อมและให้ความรู้", items: ["14", "15", "16", "19", "20", "21", "22", "23"], color: "bg-[#8ab278] border-[#8ab278] text-white" }
    };

    const FIVE_MOMENT_BUNDLE_MAPPING = {
      M1: { label: "Moment 1", th: "ก่อนสัมผัสผู้ป่วย", items: ["1.1", "1"], color: "bg-[#238885] border-[#238885] text-white" },
      M2: { label: "Moment 2", th: "ก่อนทำหัตถการ", items: ["1.2", "2"], color: "bg-[#16bba6] border-[#16bba6] text-white" },
      M3: { label: "Moment 3", th: "หลังสัมผัสผู้ป่วย", items: ["1.3", "3"], color: "bg-[#8ab278] border-[#8ab278] text-white" },
      M4: { label: "Moment 4", th: "หลังสัมผัสสิ่งคัดหลั่ง", items: ["1.4", "4"], color: "bg-[#e9c460] border-[#e9c460] text-white" },
      M5: { label: "Moment 5", th: "หลังสัมผัสสิ่งแวดล้อม", items: ["1.5", "5"], color: "bg-[#314566] border-[#314566] text-white" }
    };

    const SEVEN_STEP_BUNDLE_MAPPING = {
      S1: { label: "Step 1", th: "ฝ่ามือถูกัน", items: ["1.1", "1"], color: "bg-[#238885] border-[#238885] text-white" },
      S2: { label: "Step 2", th: "ฝ่ามือถูหลังมือ", items: ["1.2", "2"], color: "bg-[#16bba6] border-[#16bba6] text-white" },
      S3: { label: "Step 3", th: "ฝ่ามือถูหน้ามือและซอกนิ้ว", items: ["1.3", "3"], color: "bg-[#8ab278] border-[#8ab278] text-white" },
      S4: { label: "Step 4", th: "หลังมือถูฝ่ามือ", items: ["1.4", "4"], color: "bg-[#e9c460] border-[#e9c460] text-white" },
      S5: { label: "Step 5", th: "ถูนิ้วหัวแม่มือ", items: ["1.5", "5"], color: "bg-[#f1a164] border-[#f1a164] text-white" },
      S6: { label: "Step 6", th: "ปลายนิ้วถูขวางฝ่ามือ", items: ["1.6", "6"], color: "bg-[#314566] border-[#314566] text-white" },
      S7: { label: "Step 7", th: "ถูวนรอบข้อมือ", items: ["1.7", "7"], color: "bg-[#32355c] border-[#32355c] text-white" }
    };

    const getBundleMappingForType = (type) => {
        if (!type) return { mapping: {}, keys: [] };
        const t = String(type).trim().toUpperCase();
        if (t.includes('CAUTI')) return { mapping: CAUTI_BUNDLE_MAPPING, keys: ['H', 'A', 'R', 'M'] };
        if (t.includes('VAP')) return { mapping: VAP_BUNDLE_MAPPING, keys: ['W', 'H', 'A', 'P', 'O'] };
        if (t.includes('MDRO ควบคุมพิเศษ') || t.includes('MDRO พิเศษ') || t.includes('MDRCOTORL') || t.includes('DROCONTORL') || t.includes('MDROCONTORL')) return { mapping: MDRO_BUNDLE_MAPPING, keys: ['C', 'H', 'I', 'P', 'E'] };
        // MDRO ธรรมดา: ชื่อแบบประเมินจริงในชีตคือ "MDRO" ล้วน (ข้อ 1–23) — ต้องมาหลังเช็ก MDRO ควบคุมพิเศษ/MDROcontorl ข้างบน
        if (t.includes('MDRO (ธรรมดา)') || t.includes('MDRO ธรรมดา') || t.includes('MDRO')) return { mapping: MDRO_NORMAL_BUNDLE_MAPPING, keys: ['C', 'H', 'I', 'P', 'E'] };
        if (t.includes('5 MOMENT')) return { mapping: FIVE_MOMENT_BUNDLE_MAPPING, keys: ['M1', 'M2', 'M3', 'M4', 'M5'] };
        if (t.includes('7 STEP')) return { mapping: SEVEN_STEP_BUNDLE_MAPPING, keys: ['S1', 'S2', 'S3', 'S4', 'S5', 'S6', 'S7'] };
        return { mapping: {}, keys: [] };
    };

    const getBundleKeysForItem = (itemId, type) => {
        const { mapping } = getBundleMappingForType(type);
        const keys = [];
        for (const [key, config] of Object.entries(mapping)) {
           if (config.items.includes(String(itemId).trim())) { keys.push(key); }
        }
        return keys;
    };

    const getBundleBadgeColor = (key, type) => {
        const { mapping } = getBundleMappingForType(type);
        const config = mapping[key];
        if (!config) return 'bg-[#32355c] text-white';
        const match = config.color.match(/(bg-\[[^\]]+\])/);
        return match ? match[1] : 'bg-[#32355c] text-white';
    };

    const getActualBundleItemsCount = (mapping, checklist) => {
        if (!checklist || !mapping) return 0;
        const availableItems = new Set();
        checklist.forEach(sec => sec.items && sec.items.forEach(item => availableItems.add(String(item.id).trim())));
        const matchedItems = new Set();
        Object.values(mapping).forEach(c => {
            c.items.forEach(i => {
                if (availableItems.has(String(i).trim())) matchedItems.add(String(i).trim());
            });
        });
        return matchedItems.size;
    };

    const getSectionColor = (id) => {
        switch(id) {
          case 1: return { bg: 'bg-[#285c6c]/10', headerBg: 'bg-[#285c6c]', headerText: 'text-white', border: 'border-[#285c6c]/30', text: 'text-[#285c6c]', itemText: 'text-[#1d434f]' };
          case 2: return { bg: 'bg-[#238885]/10', headerBg: 'bg-[#238885]', headerText: 'text-white', border: 'border-[#238885]/30', text: 'text-[#238885]', itemText: 'text-[#175c5a]' };
          case 3: return { bg: 'bg-[#314566]/10', headerBg: 'bg-[#314566]', headerText: 'text-white', border: 'border-[#314566]/30', text: 'text-[#314566]', itemText: 'text-[#1f2c42]' };
          case 4: return { bg: 'bg-[#8ab278]/10', headerBg: 'bg-[#8ab278]', headerText: 'text-white', border: 'border-[#8ab278]/30', text: 'text-[#5a7d4a]', itemText: 'text-[#5a7d4a]' };
          case 5: return { bg: 'bg-[#f1a164]/10', headerBg: 'bg-[#f1a164]', headerText: 'text-white', border: 'border-[#f1a164]/30', text: 'text-[#c2651b]', itemText: 'text-[#c2651b]' };
          case 6: return { bg: 'bg-[#e9c460]/10', headerBg: 'bg-[#e9c460]', headerText: 'text-[#32355c]', border: 'border-[#e9c460]/30', text: 'text-[#b48c20]', itemText: 'text-[#b48c20]' };
          case 7: return { bg: 'bg-[#32355c]/10', headerBg: 'bg-[#32355c]', headerText: 'text-white', border: 'border-[#32355c]/30', text: 'text-[#32355c]', itemText: 'text-[#1f213b]' };
          default: return { bg: 'bg-[#16bba6]/10', headerBg: 'bg-[#16bba6]', headerText: 'text-white', border: 'border-[#16bba6]/30', text: 'text-[#0e8a7a]', itemText: 'text-[#0e8a7a]' };
        }
    };

    const SearchableSelect = ({ label, options, value, onChange, placeholder }) => {
      const [isOpen, setIsOpen] = useState(false);
      const [search, setSearch] = useState("");
      const dropdownRef = useRef(null);

      useEffect(() => {
        const handleClickOutside = (event) => {
          if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setIsOpen(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
      }, []);

      const filteredOptions = options.filter(opt => opt.toLowerCase().includes(search.toLowerCase()));

      return (
        <div className={`relative w-full ${isOpen ? 'z-50' : ''}`} ref={dropdownRef}>
          <label className="block text-xl font-bold text-[#32355c] mb-2">{label}</label>
          <div 
            className="flex items-center justify-between w-full p-4 border-2 border-gray-300 rounded-xl bg-white cursor-pointer hover:border-[#238885] transition-colors shadow-sm"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className={`text-lg font-bold ${value ? "text-[#32355c]" : "text-gray-400"}`}>{value || placeholder}</span>
            <ChevronDown className="w-6 h-6 text-gray-400" />
          </div>
          {isOpen && (
            <div className="absolute z-50 w-full mt-1 bg-white border-2 border-gray-200 rounded-xl shadow-2xl max-h-64 flex flex-col">
              <div className="p-3 border-b-2 border-gray-100 sticky top-0 bg-white rounded-t-xl">
                <div className="relative">
                  <Search className="absolute left-3 top-3.5 w-6 h-6 text-gray-400" />
                  <input type="text" className="w-full pl-12 pr-4 py-3 text-lg border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#16bba6]/50 bg-gray-50 text-[#32355c] placeholder-gray-400 font-bold" placeholder="พิมพ์ค้นหา (1-2 ตัวอักษร)..." value={search} onChange={(e) => setSearch(e.target.value)} onClick={(e) => e.stopPropagation()} />
                </div>
              </div>
              <div className="overflow-y-auto hide-scrollbar">
                {filteredOptions.length > 0 ? (
                  filteredOptions.map((opt) => (
                    <div key={opt} className="px-6 py-4 hover:bg-gray-50 cursor-pointer text-[#314566] text-lg font-bold border-b border-gray-50 last:border-0" onClick={() => { onChange(opt); setIsOpen(false); setSearch(""); }}>
                      {opt}
                    </div>
                  ))
                ) : (
                  <div className="px-6 py-5 text-lg text-gray-500 text-center font-bold">ไม่พบข้อมูล</div>
                )}
              </div>
            </div>
          )}
        </div>
      );
    };

    // ===================================================================
    // กราฟภาพรวม (วาดด้วย SVG/CSS ล้วน ไม่พึ่งไลบรารีภายนอก/CDN — ทำงานออฟไลน์ + พิมพ์ได้)
    // ===================================================================
    const scoreHex = (p) => { const v = parseFloat(p); if (isNaN(v)) return '#cbd5e1'; if (v >= 80) return '#8ab278'; if (v >= 60) return '#e9c460'; return '#f1a164'; };
    // จัดรูปแบบร้อยละ: ทศนิยม 2 ตำแหน่ง แต่ถ้าเป็นจำนวนเต็ม (เช่น 100, 80, 50) ไม่ใส่ทศนิยม
    const fmtPct = (p) => { const v = parseFloat(p); if (isNaN(v)) return '0'; return Number.isInteger(v) ? String(v) : v.toFixed(2); };
    // ไล่เฉดสีตามเกณฑ์ 2 สีโทนเดียวกัน (ฐานเข้ม → อ่อนด้านบน)
    const scoreGrad = (p) => { const v = parseFloat(p); if (isNaN(v)) return 'linear-gradient(to top,#cbd5e1,#e2e8f0)'; if (v >= 80) return 'linear-gradient(to top,#5a7d4a,#a7c98f)'; if (v >= 60) return 'linear-gradient(to top,#c9a74a,#f2dd93)'; return 'linear-gradient(to top,#d97e45,#f6b78a)'; };
    // สีข้อความ (เฉดเข้ม) ให้อ่านชัดคู่กับกราฟไล่เฉด
    const scoreDark = (p) => { const v = parseFloat(p); if (isNaN(v)) return '#64748b'; if (v >= 80) return '#4d6b40'; if (v >= 60) return '#9c750e'; return '#bd570d'; };

    const ChartCard = ({ title, subtitle, children, action }) => (
      <div className="bg-white rounded-3xl border-2 border-gray-200 shadow-sm p-6 print:border-gray-300 print:shadow-none break-inside-avoid">
        <div className="mb-5 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h4 className="text-lg font-black text-[#32355c] leading-tight">{title}</h4>
            {subtitle ? <p className="text-sm text-slate-400 font-medium mt-1">{subtitle}</p> : null}
          </div>
          {action || null}
        </div>
        {children}
      </div>
    );

    const ChartLegend = () => (
      <div className="flex flex-wrap gap-4 mt-5 pt-4 border-t border-gray-100 text-xs font-bold">
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm inline-block" style={{ background: 'linear-gradient(to top,#5a7d4a,#a7c98f)', WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}></span> ดี (≥80%)</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm inline-block" style={{ background: 'linear-gradient(to top,#c9a74a,#f2dd93)', WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}></span> พอใช้ (60–79%)</span>
        <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-sm inline-block" style={{ background: 'linear-gradient(to top,#d97e45,#f6b78a)', WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}></span> ควรปรับปรุง (&lt;60%)</span>
      </div>
    );

    // แท่งแนวตั้ง (ค่า 0–100%) พร้อมแกน Y และเส้นกริดแนวนอน
    const VBarChart = ({ data }) => {
      if (!data || data.length === 0) return <div className="text-slate-400 text-center py-10 font-medium">ยังไม่มีข้อมูล</div>;
      const H = 190;
      const ticks = [100, 75, 50, 25, 0];
      const colMinW = 64;
      return (
        <div className="w-full overflow-x-auto">
          <div className="flex pt-5" style={{ minWidth: Math.max(data.length * colMinW + 40, 280) }}>
            {/* แกน Y (สเกลร้อยละ) */}
            <div className="relative shrink-0" style={{ width: 30, height: H }}>
              {ticks.map(t => (
                <div key={t} className="absolute right-1 -translate-y-1/2 text-[10px] text-slate-400 font-medium" style={{ top: H - (t / 100) * H }}>{t}</div>
              ))}
            </div>
            {/* พื้นที่กราฟ */}
            <div className="flex-1">
              <div className="relative" style={{ height: H }}>
                {/* เส้นกริดแนวนอน (เส้นล่างสุด = แกน X) */}
                {ticks.map(t => (
                  <div key={t} className={t === 0 ? 'absolute inset-x-0 border-t-2 border-gray-300' : 'absolute inset-x-0 border-t border-gray-200'} style={{ top: H - (t / 100) * H }}></div>
                ))}
                {/* แท่ง */}
                <div className="absolute inset-0 flex items-end justify-around gap-3">
                  {data.map((d, i) => {
                    const v = parseFloat(d.value) || 0;
                    return (
                      <div key={i} className="flex flex-col items-center justify-end flex-1" style={{ minWidth: colMinW, height: H }}>
                        <div className="text-xs sm:text-sm font-black mb-0.5 whitespace-nowrap" style={{ color: scoreDark(v) }}>{fmtPct(v)}%</div>
                        <div style={{ height: Math.max((v / 100) * H, 2), width: '64%', maxWidth: 50, background: scoreGrad(v), borderRadius: '6px 6px 0 0', WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}></div>
                      </div>
                    );
                  })}
                </div>
              </div>
              {/* ป้ายแกน X */}
              <div className="flex justify-around gap-3">
                {data.map((d, i) => (
                  <div key={i} className="flex flex-col items-center flex-1" style={{ minWidth: colMinW }}>
                    <div className="text-xs font-bold text-slate-600 mt-2 text-center leading-tight" style={{ maxWidth: 100 }}>{d.label}</div>
                    {d.count != null ? <div className="text-[10px] text-slate-400 font-medium mt-1 text-center leading-tight" style={{ maxWidth: 100 }}>{d.count} ครั้ง{d.people != null ? ` · ${d.people} คน/เหตุฯ` : ''}</div> : null}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    };

    // แท่งแนวนอน (ชื่อยาวอ่านง่าย)
    const HBarChart = ({ data }) => {
      if (!data || data.length === 0) return <div className="text-slate-400 text-center py-10 font-medium">ยังไม่มีข้อมูล</div>;
      return (
        <div className="flex flex-col gap-3">
          {data.map((d, i) => {
            const v = parseFloat(d.value) || 0;
            return (
              <div key={i} className="flex items-center gap-3">
                <div className="w-32 sm:w-48 shrink-0 text-sm font-bold text-slate-700 text-right truncate" title={d.label}>{d.label}</div>
                <div className="flex-1 bg-slate-100 rounded-full h-6 overflow-hidden">
                  <div style={{ width: `${Math.max(v, 1.5)}%`, background: scoreHex(v), height: '100%', borderRadius: '9999px', WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}></div>
                </div>
                <div className="w-20 shrink-0 text-sm font-black text-right" style={{ color: scoreHex(v) }}>{fmtPct(v)}%{d.count != null ? <span className="text-[10px] text-slate-400 font-medium block leading-none">{d.count} ครั้ง</span> : null}</div>
              </div>
            );
          })}
        </div>
      );
    };

    // เส้น (แนวโน้มตามเวลา) — SVG
    const LineChart = ({ data }) => {
      if (!data || data.length === 0) return <div className="text-slate-400 text-center py-10 font-medium">ยังไม่มีข้อมูล</div>;
      const W = Math.max(data.length * 92, 340), H = 230, padX = 44, padY = 30, plotW = W - padX * 2, plotH = H - padY * 2;
      const x = (i) => data.length === 1 ? padX + plotW / 2 : padX + (i / (data.length - 1)) * plotW;
      const y = (v) => padY + plotH - (Math.min(Math.max(v, 0), 100) / 100) * plotH;
      const pts = data.map((d, i) => `${x(i)},${y(parseFloat(d.value) || 0)}`).join(' ');
      return (
        <div className="w-full overflow-x-auto">
          <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', minWidth: Math.min(W, 620), height: 'auto' }} preserveAspectRatio="xMidYMid meet">
            {[0, 25, 50, 75, 100].map(g => { const gy = y(g); return (
              <g key={g}>
                <line x1={padX} y1={gy} x2={W - padX} y2={gy} stroke="#e5e7eb" strokeWidth="1" />
                <text x={padX - 8} y={gy + 4} textAnchor="end" fontSize="11" fill="#94a3b8">{g}</text>
              </g>
            ); })}
            <polyline points={pts} fill="none" stroke="#238885" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
            {data.map((d, i) => { const v = parseFloat(d.value) || 0; return (
              <g key={i}>
                <circle cx={x(i)} cy={y(v)} r="4.5" fill={scoreHex(v)} stroke="#fff" strokeWidth="1.5" />
                <text x={x(i)} y={y(v) - 11} textAnchor="middle" fontSize="11" fontWeight="700" fill="#238885">{fmtPct(v)}%</text>
                <text x={x(i)} y={H - 8} textAnchor="middle" fontSize="11" fill="#64748b">{d.label}</text>
              </g>
            ); })}
          </svg>
        </div>
      );
    };

    function App() {
      const [viewMode, setViewMode] = useState("department"); 
      const [hospitalRecords, setHospitalRecords] = useState(() => {
        try {
          const saved = localStorage.getItem('ic_hospital_records');
          if (saved) return JSON.parse(saved);
        } catch (e) { /* localStorage อาจถูกปิด (คุกกี้ปิด/Private Mode) — เริ่มด้วยค่าว่างแทนจอขาว */ }
        return [];
      });

      const [isHistoryAuthenticated, setIsHistoryAuthenticated] = useState(false);

      // การตั้งค่าแอดมิน: "หน่วยเสี่ยง" แยกตามแบบประเมิน (riskUnitsByType) + สวิตช์เฉลี่ยเฉพาะหน่วยเสี่ยง
      const [appSettings, setAppSettings] = useState({ riskAvgEnabled: false, riskUnitsByType: {} });
      const [isSavingSettings, setIsSavingSettings] = useState(false);
      useEffect(() => {
         (async () => {
            let loaded = null;
            try {
               const res = await fetch(GOOGLE_SCRIPT_URL + "?action=getSettings");
               const j = await res.json();
               if (j && j.status === 'success' && j.data) loaded = j.data;
            } catch (e) { /* backend เก่ายังไม่มี getSettings — ใช้ค่าจากเครื่องแทน */ }
            if (!loaded) { try { const ls = localStorage.getItem('ic_app_settings'); if (ls) loaded = JSON.parse(ls); } catch (e) {} }
            if (loaded) {
               let byType = (loaded.riskUnitsByType && typeof loaded.riskUnitsByType === 'object') ? loaded.riskUnitsByType : {};
               // รองรับค่าเวอร์ชันเก่า (riskUnits เป็น list เดียว) — ไม่ย้ายอัตโนมัติ ให้แอดมินตั้งใหม่รายแบบประเมิน
               setAppSettings({ riskAvgEnabled: !!loaded.riskAvgEnabled, riskUnitsByType: byType });
            }
         })();
      }, []);
      const saveAppSettings = async (next) => {
         setIsSavingSettings(true);
         setAppSettings(next);
         try { localStorage.setItem('ic_app_settings', JSON.stringify(next)); } catch (e) {}
         try {
            if (GOOGLE_SCRIPT_URL && GOOGLE_SCRIPT_URL !== "YOUR_WEB_APP_URL_HERE") {
               await fetch(GOOGLE_SCRIPT_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ settingsData: next }) });
            }
         } catch (e) { console.error("Error saving settings:", e); }
         finally { setIsSavingSettings(false); }
      };

      const [dynamicChecklists, setDynamicChecklists] = useState(null);
      const [isLoadingChecklists, setIsLoadingChecklists] = useState(true);
      const [isSyncingChecklist, setIsSyncingChecklist] = useState(false);
      const [assessorList, setAssessorList] = useState(FALLBACK_ASSESSOR_LIST);
      const [signatures, setSignatures] = useState([]); // รายชื่อผู้ลงนามทีม IPC (ชื่อ/ตำแหน่ง/กลุ่มงาน/รูปลายเซ็น base64) จากชีต "ลงนาม"

      // --- ตัวแปรสำหรับระบบแสดงพรีวิวและดาวน์โหลด PDF ---
      const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
      const [pdfPreviewState, setPdfPreviewState] = useState({ isOpen: false, htmlContent: '', filename: '' });
      const [blankFormPickerOpen, setBlankFormPickerOpen] = useState(false);
      const [blankFormPreview, setBlankFormPreview] = useState({ isOpen: false, type: '', html: '' });
      const blankFormIframeRef = useRef(null);

      // ครอบ try/catch กัน Safari โหมดส่วนตัว (Private Mode) / โควตาเต็ม โยน QuotaExceededError แล้วทำแอปจอขาวบนมือถือ/ไอแพด
      useEffect(() => { try { localStorage.setItem('ic_hospital_records', JSON.stringify(hospitalRecords)); } catch (e) { /* ข้ามการบันทึกลงเครื่องได้ ไม่กระทบการใช้งาน */ } }, [hospitalRecords]);
      
      const fetchChecklistsData = async (isManual = false) => {
          setIsSyncingChecklist(true);
          const sheetId = '1y5CHVtMVWJ8Wge7YOEqrcLENHnDNxns-_Y9j-FuVFjU';
          
          try {
            try {
                const nameUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json&sheet=name`;
                const nameRes = await fetch(nameUrl);
                const nameText = await nameRes.text();
                const nameJsonString = nameText.match(/google\.visualization\.Query\.setResponse\(([\s\S\w]+)\);/)[1];
                const nameJsonData = JSON.parse(nameJsonString);
                const fetchedAssessors = ["อื่นๆ"];
                nameJsonData.table.rows.forEach(row => {
                    if (row && row.c && row.c[0]) {
                        const nameVal = row.c[0].f ? String(row.c[0].f).trim() : (row.c[0].v !== null && row.c[0].v !== undefined ? String(row.c[0].v).trim() : '');
                        if (nameVal && !['ชื่อ', 'ชื่อผู้ประเมิน', 'ผู้ประเมิน', 'รายชื่อผู้ประเมิน', 'รายชื่อ'].includes(nameVal)) {
                            fetchedAssessors.push(nameVal);
                        }
                    }
                });
                if (fetchedAssessors.length > 1) {
                    setAssessorList(fetchedAssessors);
                }
            } catch (e) {
                console.error("Error fetching assessors:", e);
            }

            const sheetName = 'total';
            const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(sheetName)}`;
            const response = await fetch(url);
            const text = await response.text();
            
            const jsonString = text.match(/google\.visualization\.Query\.setResponse\(([\s\S\w]+)\);/)[1];
            const jsonData = JSON.parse(jsonString);
            const rows = jsonData.table.rows;
            const parsedData = {};
            const getVal = (col) => {
                if (!col) return '';
                if (col.f !== undefined && col.f !== null) return String(col.f).trim();
                if (col.v !== undefined && col.v !== null) return String(col.v).trim();
                return '';
            };
            const lastMainOrderMap = {}; 

            rows.forEach((row) => {
              if (!row || !row.c || !row.c[0]) return;
              
              const assessName = getVal(row.c[0]);
              if (!assessName || assessName === 'ชื่อแบบประเมิน' || assessName === 'A') return;

              const rawMainOrder = getVal(row.c[1]);
              const subOrder = getVal(row.c[2]);
              const activity = getVal(row.c[3]);

              if (!parsedData[assessName]) {
                parsedData[assessName] = [];
                lastMainOrderMap[assessName] = 'ทั่วไป';
              }

              let mainOrder = rawMainOrder;
              if (mainOrder) {
                  lastMainOrderMap[assessName] = mainOrder;
              } else {
                  mainOrder = lastMainOrderMap[assessName];
              }

              let section = parsedData[assessName].find(s => String(s.id) === String(mainOrder));
              
              if (rawMainOrder && !subOrder && activity) {
                  if (!section) {
                      section = { id: String(mainOrder), title: activity, rawTitleText: activity, items: [] };
                      parsedData[assessName].push(section);
                  } else {
                      section.title = activity;
                      section.rawTitleText = activity;
                  }
              } else {
                  if (!section) {
                      section = { id: String(mainOrder), title: mainOrder === 'ทั่วไป' ? 'รายการประเมิน' : `หมวดที่ ${mainOrder}`, items: [] };
                      parsedData[assessName].push(section);
                  }
              }

              if (activity) {
                  if (subOrder) {
                      if (!section.items.find(i => i.id === String(subOrder))) {
                          section.items.push({ id: String(subOrder), text: activity });
                      }
                  } else if (rawMainOrder) {
                      if (!section.items.find(i => i.id === String(rawMainOrder))) {
                          section.items.push({ id: String(rawMainOrder), text: activity });
                      }
                  }
              }
            });

            Object.keys(parsedData).forEach(key => {
                parsedData[key].forEach(section => {
                    if (section.items.length > 1 && section.rawTitleText) {
                        const filteredItems = section.items.filter(item => item.text.trim() !== section.rawTitleText.trim());
                        if (filteredItems.length > 0) {
                            section.items = filteredItems;
                        }
                    }
                });

                parsedData[key].sort((a, b) => {
                    const numA = parseFloat(a.id) || 0;
                    const numB = parseFloat(b.id) || 0;
                    return numA - numB;
                });
            });

            setDynamicChecklists(parsedData);
            if (isManual) {
               setPopupConfig({ isOpen: true, title: 'ซิงค์สำเร็จ', message: 'อัปเดตข้อมูลรายการประเมินล่าสุดจาก Google Sheet เรียบร้อยแล้ว', type: 'info', onConfirm: null });
            }
          } catch (error) {
            console.error("Error fetching dynamic checklists:", error);
            if (!isManual) setDynamicChecklists({});
            else setPopupConfig({ isOpen: true, title: 'เกิดข้อผิดพลาด', message: 'ไม่สามารถดึงข้อมูลแบบประเมินได้ในขณะนี้', type: 'error', onConfirm: null });
          } finally {
            setIsLoadingChecklists(false);
            setIsSyncingChecklist(false);
          }
      };

      useEffect(() => {
        if (viewMode === 'department') {
          fetchChecklistsData();
        }
      }, [viewMode]);

      // ดึงรายชื่อ + รูปลายเซ็นทีม IPC จากชีต "ลงนาม" (ผ่าน Apps Script — คืนรูปเป็น base64 กัน CORS ตอนทำ PDF) ครั้งเดียวตอนโหลด
      useEffect(() => {
        (async () => {
          try {
            if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL === "YOUR_WEB_APP_URL_HERE") return;
            const res = await fetch(GOOGLE_SCRIPT_URL + "?action=getSignatures");
            const j = await res.json();
            if (j && j.status === 'success' && Array.isArray(j.data)) setSignatures(j.data);
          } catch (e) { /* เงียบ: ถ้าดึงลายเซ็นไม่ได้ เอกสารก็ยังพิมพ์ได้ตามปกติ */ }
        })();
      }, []);

      // --- ฟังก์ชันหลักสำหรับแปลง HTML ให้เป็นภาพ JPG แล้วนำไปวางลงบนหน้า PDF (WYSIWYG 100%) ---
      const triggerPDFDownloadFromPreview = () => {
        setIsGeneratingPDF(true);
        window.scrollTo(0, 0);

        setTimeout(() => {
            // สร้างกล่องจำลองซ่อนไว้ เพื่อทำการแคปเจอร์
            const wrapper = document.createElement('div');
            wrapper.style.position = 'absolute';
            wrapper.style.top = '0';
            wrapper.style.left = '-9999px';
            wrapper.style.width = '794px'; // ความกว้างกระดาษ A4 ที่ 96 DPI
            wrapper.style.backgroundColor = '#ffffff';
            wrapper.style.zIndex = '-9999'; 
            
            wrapper.innerHTML = pdfPreviewState.htmlContent;
            document.body.appendChild(wrapper);

            setTimeout(async () => {
                try {
                    const pages = wrapper.querySelectorAll('.pdf-page');
                    const { jsPDF } = window.jspdf;
                    const pdf = new jsPDF('p', 'mm', 'a4');
                    const pdfWidth = pdf.internal.pageSize.getWidth();
                    const pdfHeight = pdf.internal.pageSize.getHeight();
                    
                    for (let i = 0; i < pages.length; i++) {
                        if (i > 0) pdf.addPage();
                        
                        // เอา Shadow และ Margin ออกชั่วคราวเพื่อให้ภาพคมชัดติดขอบกระดาษพอดี
                        const originalShadow = pages[i].style.boxShadow;
                        const originalMargin = pages[i].style.margin;
                        pages[i].style.boxShadow = 'none';
                        pages[i].style.margin = '0';

                        const canvas = await window.html2canvas(pages[i], { 
                            scale: 2, 
                            useCORS: true,
                            letterRendering: true
                        });
                        
                        // คืนค่า CSS
                        pages[i].style.boxShadow = originalShadow;
                        pages[i].style.margin = originalMargin;

                        const imgData = canvas.toDataURL('image/jpeg', 1.0);
                        
                        // คำนวณสัดส่วนให้ภาพพอดีกับหน้า PDF 100% ไม่ตกขอบ (Auto Fit-to-Page)
                        const canvasWidth = canvas.width;
                        const canvasHeight = canvas.height;
                        const ratio = Math.min(pdfWidth / canvasWidth, pdfHeight / canvasHeight);
                        const finalWidth = canvasWidth * ratio;
                        const finalHeight = canvasHeight * ratio;
                        const startX = (pdfWidth - finalWidth) / 2; // จัดกึ่งกลางแนวนอน
                        const startY = (pdfHeight - finalHeight) / 2; // จัดกึ่งกลางแนวตั้ง

                        pdf.addImage(imgData, 'JPEG', startX, startY, finalWidth, finalHeight);
                    }
                    
                    pdf.save(pdfPreviewState.filename);
                    if (document.body.contains(wrapper)) document.body.removeChild(wrapper);
                    setIsGeneratingPDF(false);
                    setPdfPreviewState(prev => ({ ...prev, isOpen: false }));
                } catch (err) {
                    console.error("PDF generation error:", err);
                    if (document.body.contains(wrapper)) document.body.removeChild(wrapper);
                    setIsGeneratingPDF(false);
                    showPopup({ title: 'เกิดข้อผิดพลาด', message: 'ไม่สามารถสร้างไฟล์ PDF ได้', type: 'error' });
                }
            }, 300); // รอ DOM เรนเดอร์
        }, 150);
      };

      // --- บันทึกเป็นภาพ JPG (แต่ละหน้าเป็น 1 ไฟล์) ---
      const triggerJPGDownloadFromPreview = () => {
        setIsGeneratingPDF(true);
        window.scrollTo(0, 0);
        setTimeout(() => {
          const wrapper = document.createElement('div');
          wrapper.style.cssText = 'position:absolute;top:0;left:-9999px;width:794px;background:#ffffff;z-index:-9999;';
          wrapper.innerHTML = pdfPreviewState.htmlContent;
          document.body.appendChild(wrapper);
          setTimeout(async () => {
            try {
              const pages = wrapper.querySelectorAll('.pdf-page');
              const base = (pdfPreviewState.filename || 'document').replace(/\.pdf$/i, '');
              for (let i = 0; i < pages.length; i++) {
                const oS = pages[i].style.boxShadow, oM = pages[i].style.margin;
                pages[i].style.boxShadow = 'none'; pages[i].style.margin = '0';
                const canvas = await window.html2canvas(pages[i], { scale: 2, useCORS: true, letterRendering: true, backgroundColor: '#ffffff' });
                pages[i].style.boxShadow = oS; pages[i].style.margin = oM;
                const link = document.createElement('a');
                link.href = canvas.toDataURL('image/jpeg', 0.95);
                link.download = pages.length > 1 ? `${base}_หน้า${i + 1}.jpg` : `${base}.jpg`;
                document.body.appendChild(link); link.click(); document.body.removeChild(link);
                await new Promise(r => setTimeout(r, 350)); // เว้นจังหวะกันเบราว์เซอร์บล็อกดาวน์โหลดหลายไฟล์
              }
              if (document.body.contains(wrapper)) document.body.removeChild(wrapper);
              setIsGeneratingPDF(false);
              setPdfPreviewState(prev => ({ ...prev, isOpen: false }));
            } catch (err) {
              console.error("JPG generation error:", err);
              if (document.body.contains(wrapper)) document.body.removeChild(wrapper);
              setIsGeneratingPDF(false);
              showPopup({ title: 'เกิดข้อผิดพลาด', message: 'ไม่สามารถสร้างไฟล์ JPG ได้', type: 'error' });
            }
          }, 300);
        }, 150);
      };

      // --- สั่งพิมพ์จากพรีวิว ---
      // ใช้วิธีเดียวกับบันทึก PDF (html2canvas → ภาพ → jsPDF) แล้วสั่งพิมพ์ไฟล์ PDF นั้นเลย
      // เพื่อให้พรีวิวก่อนพิมพ์ "ตรงกับเอกสารเป๊ะ ต่อเนื่อง ไม่เพี้ยน" (ไม่พิมพ์จาก DOM ที่แบ่งหน้าเพี้ยน)
      const triggerPrintFromPreview = () => {
        if (!window.html2canvas || !window.jspdf) {
          showPopup({ title: 'ต้องออนไลน์', message: 'การสั่งพิมพ์ต้องเชื่อมต่ออินเทอร์เน็ต (โหลดตัวช่วยสร้างเอกสาร) ลองใหม่อีกครั้งครับ', type: 'error' });
          return;
        }
        setIsGeneratingPDF(true);
        window.scrollTo(0, 0);
        setTimeout(() => {
          const wrapper = document.createElement('div');
          wrapper.style.cssText = 'position:absolute;top:0;left:-9999px;width:794px;background:#ffffff;z-index:-9999;';
          wrapper.innerHTML = pdfPreviewState.htmlContent;
          document.body.appendChild(wrapper);
          setTimeout(async () => {
            try {
              const pages = wrapper.querySelectorAll('.pdf-page');
              const { jsPDF } = window.jspdf;
              const pdf = new jsPDF('p', 'mm', 'a4');
              const pdfW = pdf.internal.pageSize.getWidth(), pdfH = pdf.internal.pageSize.getHeight();
              for (let i = 0; i < pages.length; i++) {
                if (i > 0) pdf.addPage();
                const oS = pages[i].style.boxShadow, oM = pages[i].style.margin;
                pages[i].style.boxShadow = 'none'; pages[i].style.margin = '0';
                const canvas = await window.html2canvas(pages[i], { scale: 2, useCORS: true, letterRendering: true, backgroundColor: '#ffffff' });
                pages[i].style.boxShadow = oS; pages[i].style.margin = oM;
                const img = canvas.toDataURL('image/jpeg', 1.0);
                const ratio = Math.min(pdfW / canvas.width, pdfH / canvas.height);
                const w = canvas.width * ratio, h = canvas.height * ratio;
                pdf.addImage(img, 'JPEG', (pdfW - w) / 2, (pdfH - h) / 2, w, h);
              }
              if (document.body.contains(wrapper)) document.body.removeChild(wrapper);
              pdf.autoPrint();
              const url = pdf.output('bloburl');
              const win = window.open(url, '_blank');
              if (!win) {
                // ป๊อปอัปถูกบล็อก → พิมพ์ผ่าน iframe ซ่อนแทน
                const iframe = document.createElement('iframe');
                iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;';
                iframe.src = url;
                iframe.onload = () => { setTimeout(() => { try { iframe.contentWindow.focus(); iframe.contentWindow.print(); } catch (e) {} }, 400); };
                document.body.appendChild(iframe);
              }
              setIsGeneratingPDF(false);
              setPdfPreviewState(prev => ({ ...prev, isOpen: false }));
            } catch (err) {
              console.error("Print error:", err);
              if (document.body.contains(wrapper)) document.body.removeChild(wrapper);
              setIsGeneratingPDF(false);
              showPopup({ title: 'เกิดข้อผิดพลาด', message: 'สั่งพิมพ์ไม่สำเร็จ ลองใช้ปุ่ม "PDF" บันทึกไฟล์แล้วพิมพ์แทนได้ครับ', type: 'error' });
            }
          }, 300);
        }, 150);
      };

      // --- ฟังก์ชันสร้างโครงสร้าง HTML Table แบ่งเป็นหน้า A4 (Pagination) พร้อมทวน Header ---
      // สร้าง HTML ช่องลงนามทีม IPC (แสดงเฉพาะผู้ประเมินจริงที่มีชื่อในชีต "ลงนาม") ต่อท้ายเอกสาร
      const buildSignatureHtml = (signers) => {
          if (!signers || signers.length === 0) return '';
          const blocks = signers.map(s => {
              const img = s.image
                  ? `<img src="${s.image}" style="max-height:64px; max-width:210px; object-fit:contain; display:block; margin:0 auto 2px;" />`
                  : `<div style="height:64px;"></div>`;
              return `<div style="text-align:center; min-width:250px; margin:0 18px 16px;">
                  ${img}
                  <div style="border-top:1px dotted #000; width:230px; margin:0 auto; padding-top:6px; font-size:13pt; color:#000;">( ${s.name} )</div>
                  <div style="font-size:12pt; color:#000; margin-top:2px;">${s.position || ''}</div>
                  <div style="font-size:12pt; color:#000;">${s.group || ''}</div>
                  <div style="font-size:12pt; color:#000; margin-top:2px;">ผู้ประเมิน / ผู้นิเทศ</div>
                </div>`;
          }).join('');
          return `<div style="margin-top:34px; font-family:'Sarabun', sans-serif; page-break-inside:avoid;">
              <div style="font-size:13pt; font-weight:bold; color:#000; margin-bottom:16px;">ลงนามโดยทีมป้องกันและควบคุมการติดเชื้อ (IPC)</div>
              <div style="display:flex; flex-wrap:wrap; justify-content:center; align-items:flex-start;">${blocks}</div>
            </div>`;
      };

      // ====== สร้าง PDF แบบ "กราฟ" (ใช้กับพรีวิวสรุปภาพรวมในหน้าประวัติ ให้เหมือนที่เห็นบนจอ) ======
      const _esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

      // กราฟแท่งแนวตั้ง (static HTML) พร้อมแกน Y + เส้นกริด + สีไล่เฉด
      const barChartHTML = (data) => {
          if (!data || data.length === 0) return '<div style="text-align:center; color:#94a3b8; padding:30px;">ยังไม่มีข้อมูล</div>';
          const n = data.length;
          const dense = n > 10;            // แท่งเยอะ → หมุนป้ายเป็นแนวตั้ง กันล้นหน้า
          const H = 200, ticks = [100, 75, 50, 25, 0];
          const barMax = n > 16 ? 22 : n > 10 ? 30 : 46;
          const gap = dense ? 3 : 8;
          const valFont = n > 16 ? 8 : dense ? 9 : 13;
          const labFont = n > 16 ? 8 : dense ? 9 : 12;
          const topPad = dense ? 46 : 22;  // เผื่อที่ป้ายตัวเลขแนวตั้งเหนือแท่ง
          const yax = ticks.map(t => `<div style="position:absolute; right:4px; transform:translateY(-50%); top:${H - (t / 100) * H}px; font-size:10px; color:#94a3b8; font-weight:500;">${t}</div>`).join('');
          const grid = ticks.map(t => `<div style="position:absolute; left:0; right:0; top:${H - (t / 100) * H}px; border-top:${t === 0 ? '2px solid #d1d5db' : '1px solid #e5e7eb'};"></div>`).join('');
          const bars = data.map(d => {
              const v = parseFloat(d.value) || 0;
              const val = dense
                ? `<div style="height:42px; display:flex; align-items:flex-end; justify-content:center; width:100%; overflow:visible;"><span style="transform:rotate(-90deg); transform-origin:center; white-space:nowrap; font-size:${valFont}px; font-weight:800; color:${scoreDark(v)};">${fmtPct(v)}%</span></div>`
                : `<div style="font-size:${valFont}px; font-weight:800; margin-bottom:2px; color:${scoreDark(v)}; white-space:nowrap;">${fmtPct(v)}%</div>`;
              return `<div style="flex:1; min-width:0; display:flex; flex-direction:column; align-items:center; justify-content:flex-end; height:${H}px;">${val}<div style="height:${Math.max(v / 100 * H, 2)}px; width:${dense ? '82%' : '60%'}; max-width:${barMax}px; background:${scoreGrad(v)}; border-radius:${dense ? '3px 3px 0 0' : '6px 6px 0 0'}; -webkit-print-color-adjust:exact; print-color-adjust:exact;"></div></div>`;
          }).join('');
          const xl = data.map(d => {
              const sub = d.count != null ? (' (' + d.count + (d.people != null && !dense ? ' ครั้ง · ' + d.people + ' คน' : '') + ')') : '';
              return dense
                ? `<div style="flex:1; min-width:0; height:72px; position:relative;"><div style="position:absolute; top:6px; left:50%; transform:translateX(-50%) rotate(-58deg); transform-origin:top center; white-space:nowrap; font-size:${labFont}px; font-weight:700; color:#475569;">${_esc(d.label)}${sub}</div></div>`
                : `<div style="flex:1; min-width:0; text-align:center;"><div style="font-size:${labFont}px; font-weight:700; color:#475569; margin-top:8px; line-height:1.2;">${_esc(d.label)}</div>${d.count != null ? `<div style="font-size:10px; color:#94a3b8; margin-top:3px;">${d.count} ครั้ง${d.people != null ? ' · ' + d.people + ' คน/เหตุฯ' : ''}</div>` : ''}</div>`;
          }).join('');
          return `<div style="display:flex; padding-top:${topPad}px;"><div style="position:relative; width:30px; height:${H}px; flex:none;">${yax}</div><div style="flex:1; min-width:0;"><div style="position:relative; height:${H}px;">${grid}<div style="position:absolute; inset:0; display:flex; align-items:flex-end; justify-content:space-around; gap:${gap}px;">${bars}</div></div><div style="display:flex; justify-content:space-around; gap:${gap}px;">${xl}</div></div></div>`;
      };

      // กราฟเส้น (static SVG) แนวโน้มตามเวลา
      const lineChartHTML = (data) => {
          if (!data || data.length === 0) return '<div style="text-align:center; color:#94a3b8; padding:30px;">ยังไม่มีข้อมูล</div>';
          const W = 714, H = 230, padX = 44, padY = 30, plotW = W - padX * 2, plotH = H - padY * 2;
          const x = (i) => data.length === 1 ? padX + plotW / 2 : padX + (i / (data.length - 1)) * plotW;
          const y = (v) => padY + plotH - (Math.min(Math.max(v, 0), 100) / 100) * plotH;
          const pts = data.map((d, i) => `${x(i)},${y(parseFloat(d.value) || 0)}`).join(' ');
          const gl = [0, 25, 50, 75, 100].map(g => { const gy = y(g); return `<line x1="${padX}" y1="${gy}" x2="${W - padX}" y2="${gy}" stroke="#e5e7eb" stroke-width="1"/><text x="${padX - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#94a3b8">${g}</text>`; }).join('');
          const dots = data.map((d, i) => { const v = parseFloat(d.value) || 0; return `<circle cx="${x(i)}" cy="${y(v)}" r="4.5" fill="${scoreHex(v)}" stroke="#fff" stroke-width="1.5"/><text x="${x(i)}" y="${y(v) - 11}" text-anchor="middle" font-size="11" font-weight="700" fill="#238885">${fmtPct(v)}%</text><text x="${x(i)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="#64748b">${_esc(d.label)}</text>`; }).join('');
          return `<svg viewBox="0 0 ${W} ${H}" style="width:100%; height:auto;">${gl}<polyline points="${pts}" fill="none" stroke="#238885" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}</svg>`;
      };

      const chartLegendHTML = () => `<div style="display:flex; flex-wrap:wrap; gap:16px; margin-top:14px; padding-top:12px; border-top:1px solid #f1f5f9; font-size:11px; font-weight:700; color:#334155;"><span><span style="display:inline-block; width:13px; height:13px; border-radius:3px; background:linear-gradient(to top,#5a7d4a,#a7c98f); vertical-align:-2px; margin-right:6px;"></span>ดี (≥80%)</span><span><span style="display:inline-block; width:13px; height:13px; border-radius:3px; background:linear-gradient(to top,#c9a74a,#f2dd93); vertical-align:-2px; margin-right:6px;"></span>พอใช้ (60–79%)</span><span><span style="display:inline-block; width:13px; height:13px; border-radius:3px; background:linear-gradient(to top,#d97e45,#f6b78a); vertical-align:-2px; margin-right:6px;"></span>ควรปรับปรุง (&lt;60%)</span></div>`;

      const chartCardHTML = (title, subtitle, inner, withLegend) => `<div style="border:2px solid #e5e7eb; border-radius:18px; padding:18px 20px; margin-bottom:16px; background:#fff;"><div style="font-size:15pt; font-weight:800; color:#32355c; line-height:1.2;">${_esc(title)}</div>${subtitle ? `<div style="font-size:11pt; color:#94a3b8; margin-top:2px;">${_esc(subtitle)}</div>` : ''}<div style="margin-top:6px;">${inner}</div>${withLegend ? chartLegendHTML() : ''}</div>`;

      const overviewCardsHTML = (st) => `<div style="display:flex; gap:14px; margin-bottom:16px;"><div style="flex:1; border:2px solid #e5e7eb; border-radius:16px; padding:16px; text-align:center;"><div style="font-size:11pt; color:#64748b; font-weight:700; margin-bottom:6px;">จำนวนการประเมิน</div><div style="font-size:24pt; font-weight:900; color:#32355c;">${st.totalRecords} <span style="font-size:12pt; color:#94a3b8;">ครั้ง</span></div></div><div style="flex:1; border:2px solid #e5e7eb; border-radius:16px; padding:16px; text-align:center;"><div style="font-size:11pt; color:#64748b; font-weight:700; margin-bottom:6px;">ผู้รับการประเมิน</div><div style="font-size:24pt; font-weight:900; color:#32355c;">${st.totalPeople} <span style="font-size:12pt; color:#94a3b8;">คน/เหตุฯ</span></div></div><div style="flex:1; border:2px solid #16bba6; border-radius:16px; padding:16px; text-align:center; background:rgba(22,187,166,.08); -webkit-print-color-adjust:exact; print-color-adjust:exact;"><div style="font-size:11pt; color:#0d7a6c; font-weight:700; margin-bottom:6px;">คะแนนเฉลี่ยรวม</div><div style="font-size:24pt; font-weight:900; color:#238885;">${fmtPct(st.overallAvg)}%</div></div></div>`;

      // แบ่ง block ลงหน้า A4 ตามงบความสูง (px) แล้วประกอบเป็นหน้าเหมือน buildHTMLFromData (มี .pdf-page ให้ html2canvas จับ)
      const buildChartPages = (title, subtitle, blocks) => {
          const A4 = "width:794px; min-height:1123px; background:#fff; padding:34px 40px 48px; box-shadow:0 4px 6px rgba(0,0,0,0.2); margin:0 auto; box-sizing:border-box; position:relative; font-family:'Sarabun', sans-serif; color:#000;";
          const pages = []; let cur = [], used = 0, budget = 740;
          blocks.forEach(b => { if (cur.length && used + b.h > budget) { pages.push(cur); cur = []; used = 0; budget = 1030; } cur.push(b); used += b.h; });
          if (cur.length) pages.push(cur);
          if (pages.length === 0) pages.push([]);
          const total = pages.length;
          let html = `<div style="background-color:#cbd5e1; padding:40px 20px; display:flex; flex-direction:column; gap:30px; align-items:center;" id="pdf-pages-container">`;
          pages.forEach((pg, i) => {
              const pageNo = `<div style="position:absolute; top:15px; right:40px; font-size:12pt; color:#555; font-weight:bold;">หน้า ${i + 1}/${total}</div>`;
              const header = i === 0 ? `<div style="text-align:center; margin-bottom:18px;"><div style="font-size:20pt; font-weight:bold;">${title}</div>${subtitle ? `<div style="font-size:14pt; color:#333; margin-top:4px;">${subtitle}</div>` : ''}</div>` : '';
              html += `<div class="pdf-page" style="${A4}">${pageNo}${header}${pg.map(b => b.html).join('')}</div>`;
          });
          html += `</div>`;
          return html;
      };

      const buildHTMLFromData = (wsData, reportTitle, subtitle = '', signatureHtml = '') => {
          // สไตล์สำหรับหน้า A4 (794px x 1123px) ปรับ Padding ด้านล่าง (60px) ให้กว้างขึ้นเพื่อป้องกันตกขอบ
          const a4Style = "width: 794px; height: 1123px; background: white; padding: 35px 40px 60px 40px; box-shadow: 0 4px 6px rgba(0,0,0,0.2); margin: 0 auto; box-sizing: border-box; position: relative; overflow: hidden; display: flex; flex-direction: column;";
          
          let html = `<div style="background-color: #cbd5e1; padding: 40px 20px; display: flex; flex-direction: column; gap: 30px; align-items: center;" id="pdf-pages-container">`;
          
          const createPageHeader = (isFirst, page) => {
              const pageNumberHtml = `<div style="position: absolute; top: 15px; right: 40px; font-family: 'Sarabun', sans-serif; font-size: 12pt; color: #555; font-weight: bold;">หน้า ${page}</div>`;
              if (isFirst) {
                  return `
                      <div class="pdf-page" style="${a4Style}">
                          ${pageNumberHtml}
                          <div style="font-family: 'Sarabun', sans-serif; font-size: 14pt; color: #000; line-height: 1.4; flex-shrink: 0; padding-top: 10px;">
                              <div style="font-size: 20pt; font-weight: bold; text-align: center; margin-bottom: 5px;">${reportTitle}</div>
                              ${subtitle ? `<div style="font-size: 14pt; text-align: center; margin-bottom: 20px; color: #333;">${subtitle}</div>` : ''}
                          </div>
                          <div style="flex-grow: 1; overflow: hidden;">
                  `;
              } else {
                  return `
                      <div class="pdf-page" style="${a4Style}">
                          ${pageNumberHtml}
                          <div style="flex-grow: 1; overflow: hidden; padding-top: 20px;">
                  `;
              }
          };
          
          const closePage = () => `</div></div>`; // ปิดกล่องเนื้อหาและกล่องหน้ากระดาษ

          let isFirstPage = true;
          let pageNum = 1;
          let currentPageHtml = createPageHeader(isFirstPage, pageNum);
          let currentRowCount = 0; 
          
          // ปรับจำนวน "น้ำหนักความสูง" สูงสุดต่อหน้า
          const MAX_ROWS_FIRST_PAGE = 16;
          const MAX_ROWS_OTHER_PAGE = 21; 

          const getMaxRows = () => isFirstPage ? MAX_ROWS_FIRST_PAGE : MAX_ROWS_OTHER_PAGE;

          // ฟังก์ชันสำหรับคำนวณ "น้ำหนัก" หรือความสูงของแต่ละบรรทัด (แก้ปัญหาคำยาวจนขึ้นบรรทัดใหม่แล้วล้นหน้ากระดาษ)
          const getRowWeight = (row) => {
              if (!row || row.length === 0) return 1;
              let maxLines = 1;
              const maxCols = row.length;
              row.forEach((cell, cIdx) => {
                  const text = String(cell || "");
                  let charsPerLine = 70; 
                  if (maxCols === 6 && cIdx === 1) charsPerLine = 45; // คอลัมน์ "หัวข้อการประเมิน" แคบหน่อย
                  else if (maxCols === 2 && cIdx === 1) charsPerLine = 90; // คอลัมน์ "ข้อมูลทั่วไป" กว้างหน่อย
                  else if (maxCols > 6) charsPerLine = 20; // สำหรับตารางสรุปรวมท้ายสุด (คอลัมน์แคบ)
                  
                  const lines = Math.ceil(text.length / charsPerLine);
                  if (lines > maxLines) maxLines = lines;
              });
              return maxLines;
          };

          // ฟังก์ชันสำหรับต่อประกอบตาราง
          const flushGroup = (groupData) => {
              if (groupData.length === 0) return '';
              
              const maxCols = Math.max(...groupData.map(r => r.length));
              // ใช้ table-layout: auto สำหรับตารางสรุปรวมท้ายสุดที่มีคอลัมน์เยอะๆ
              let tableHtml = `<table style="width: 100%; border-collapse: collapse; margin-bottom: 15px; font-size: 11pt; font-family: 'Sarabun', sans-serif; table-layout: ${maxCols > 6 ? 'auto' : 'fixed'}; word-wrap: break-word;">`;
              
              // กำหนดสัดส่วนคอลัมน์ตายตัว ป้องกันตารางแหว่งตกขอบ
              if (maxCols === 2) {
                  tableHtml += `<colgroup><col style="width: 35%;"><col style="width: 65%;"></colgroup>`;
              } else if (maxCols === 3) {
                  tableHtml += `<colgroup><col style="width: 60%;"><col style="width: 20%;"><col style="width: 20%;"></colgroup>`;
              } else if (maxCols === 4) {
                  tableHtml += `<colgroup><col style="width: 40%;"><col style="width: 20%;"><col style="width: 20%;"><col style="width: 20%;"></colgroup>`;
              } else if (maxCols === 5) {
                  tableHtml += `<colgroup><col style="width: 15%;"><col style="width: 25%;"><col style="width: 20%;"><col style="width: 20%;"><col style="width: 20%;"></colgroup>`;
              } else if (maxCols === 6) {
                  tableHtml += `<colgroup><col style="width: 8%;"><col style="width: 47%;"><col style="width: 11.25%;"><col style="width: 11.25%;"><col style="width: 11.25%;"><col style="width: 11.25%;"></colgroup>`;
              }
              
              tableHtml += `<tbody>`;

              groupData.forEach((row, rIdx) => {
                  const isSubHeader = (row.length === 1 || (row.length > 1 && row.slice(1).every(v => v === "" || v === undefined || v === null)));
                  const isHeaderRow = (rIdx === 0 && maxCols > 2 && !isSubHeader);
                  
                  tableHtml += `<tr>`;
                  for (let cIdx = 0; cIdx < maxCols; cIdx++) {
                      let cellVal = row[cIdx] !== undefined && row[cIdx] !== null ? row[cIdx] : '';
                      let colSpan = 1;
                      
                      if (isSubHeader) {
                          if (cIdx === 0) { colSpan = maxCols; } else { continue; }
                      }

                      // ตรวจสอบเงื่อนไขว่าสอบตกหรือไม่ (สำหรับตารางครอสแท็บใน PDF)
                      let isFail = false;
                      if (typeof cellVal === 'string' && cellVal.includes('!!FAIL!!')) {
                          isFail = true;
                          cellVal = cellVal.replace('!!FAIL!!', '');
                      }

                      // จัดข้อความให้อยู่กึ่งกลางแนวตั้งเสมอด้วย flex ที่ div ด้านใน (html2canvas เรนเดอร์ตรงกับเบราว์เซอร์
                      // ต่างจาก vertical-align: middle ของ td ที่ html2canvas วางข้อความไทยเหลื่อมลงล่างเมื่อบันทึกเป็น PDF)
                      let tdExtra = "";          // สี/พื้นหลัง/น้ำหนักฟอนต์ ที่ td (div ด้านในสืบทอด)
                      let align = "center";       // การจัดแนวนอน: left | center
                      let innerPad = "14px 10px"; // padding ของ div ด้านใน (บน=ล่าง จึงกึ่งกลาง)
                      let lh = "1.3";
                      let fs = "";                // font-size พิเศษ (ตารางครอสแท็บ)
                      let whiteSpace = "normal";

                      // สำหรับตารางสรุปรวมท้ายสุดที่มีหลายคอลัมน์ ให้บีบช่องไฟและลดขนาดฟอนต์ลงเพื่อให้พอดีกับ A4
                      if (maxCols > 6) { innerPad = "7px 3px"; lh = "1.2"; fs = "font-size: 8pt;"; }

                      if (isHeaderRow) {
                          tdExtra += " background-color: #e5e7eb; font-weight: bold;"; align = "center";
                      } else if (isSubHeader) {
                          if (typeof cellVal === 'string' && cellVal.indexOf('!!NARRATIVE!!') === 0) {
                              cellVal = cellVal.replace('!!NARRATIVE!!', '');
                              tdExtra += " background-color: #ffffff; font-weight: normal;"; align = "left"; whiteSpace = "pre-wrap"; innerPad = "8px 10px";
                          } else {
                              tdExtra += " background-color: #f3f4f6; font-weight: bold;"; align = "left";
                          }
                      } else if (maxCols === 6) {
                          // ปรับรายการประเมินย่อย: อักษรตัวบางชิดขอบซ้ายทั้งหมด
                          tdExtra += " font-weight: 300;"; align = "left";
                      } else if (maxCols <= 6) {
                          if (cIdx === 0 && maxCols === 2) { tdExtra += " font-weight: bold; background-color: #f9fafb;"; align = "left"; }
                          else if (maxCols >= 3 && cIdx === 0) align = "left";
                          else if (maxCols >= 5 && cIdx === 1) align = "left";
                          else align = "center";

                          if (String(cellVal).includes('%')) tdExtra += " font-weight: bold;";
                          else if (cellVal === 'ปฏิบัติ' || cellVal === '✓') tdExtra += " color: #15803d; font-weight: bold;";
                          else if (cellVal === 'ไม่ปฏิบัติ' || cellVal === '✗') tdExtra += " color: #b91c1c; font-weight: bold;";
                          else if (cellVal === 'NA') tdExtra += " color: #6b7280;";
                      } else {
                          // จัดตำแหน่งเฉพาะสำหรับตารางรวมท้ายสุด (ครอสแท็บ) พร้อมใส่สีเมื่อไม่ผ่านเกณฑ์
                          if (cIdx === 0) { align = "left"; tdExtra += " font-weight: bold;"; }
                          else {
                              align = "center";
                              if (isFail) tdExtra += " font-weight: bold; color: #dc2626; background-color: #fee2e2;";
                              else tdExtra += " font-weight: bold; color: #238885;";
                          }
                      }

                      const justify = align === "left" ? "flex-start" : "center";
                      const tdStyle = `border: 1px solid #333; padding: 0; height: 1px;${tdExtra}`;
                      // overflow-wrap: anywhere — บังคับตัดบรรทัดข้อความไทยยาว ๆ ที่ไม่มีเว้นวรรค ไม่ให้ล้นขอบเซลล์ถูกตัดหาย
                      const innerStyle = `display: flex; align-items: center; justify-content: ${justify}; height: 100%; box-sizing: border-box; padding: ${innerPad}; line-height: ${lh}; white-space: ${whiteSpace}; overflow-wrap: anywhere; word-break: break-word; text-align: ${align}; ${fs}`;
                      tableHtml += `<td colspan="${colSpan}" style="${tdStyle}"><div style="${innerStyle}">${cellVal}</div></td>`;
                  }
                  tableHtml += `</tr>`;
              });
              tableHtml += `</tbody></table>`;
              return tableHtml;
          };

          // จัดกลุ่มข้อมูล
          let groups = [];
          let currentGroup = [];
          let startIndex = 0;
          if(wsData.length > 0 && wsData[0][0] && (String(wsData[0][0]).includes("แบบประเมิน") || String(wsData[0][0]).includes("สรุปผล") || String(wsData[0][0]).includes("ประวัติ"))) {
             startIndex = 2; // ข้ามชื่อหัวตารางที่ทำซ้ำ
          }

          for(let i=startIndex; i<wsData.length; i++){
              const row = wsData[i];
              if (!row || row.length === 0) {
                  if (currentGroup.length > 0) groups.push(currentGroup);
                  currentGroup = [];
              } else {
                  currentGroup.push(row);
              }
          }
          if (currentGroup.length > 0) groups.push(currentGroup);

          const isSubHeader = (r) => r.length === 1 || (r.length > 1 && r.slice(1).every(v => v === "" || v === undefined || v === null));

          // ลูปใส่แต่ละกลุ่มข้อมูลลงในหน้ากระดาษ A4
          groups.forEach((group) => {
              const groupWeightTotal = group.reduce((sum, r) => sum + getRowWeight(r), 0);

              if (groupWeightTotal > getMaxRows()) {
                  // ถ้าตารางยาวเกิน 1 หน้า ให้ดึงแถวแรก (Header) มาเตรียมไว้ทวนซ้ำ
                  const headerRow = group[0];
                  let remainingRows = group.slice(1);
                  
                  // เช็คพื้นที่ก่อนเริ่มตารางใหม่ (เผื่อพื้นที่หัวตาราง)
                  if (currentRowCount + 3 > getMaxRows()) {
                      html += currentPageHtml + closePage();
                      isFirstPage = false;
                      pageNum++;
                      currentPageHtml = createPageHeader(isFirstPage, pageNum);
                      currentRowCount = 0;
                  }

                  // แบ่งตารางเนื้อหาออกเป็น "หัวข้อใหญ่ (Sub-sections)"
                  let subSections = [];
                  let currentSec = [];
                  for(let i=0; i<remainingRows.length; i++) {
                      const r = remainingRows[i];
                      // ถ้าเจอ Sub-header ใหม่ และมีข้อมูลสะสมอยู่ ให้ตัดขึ้นหัวข้อใหม่
                      if (isSubHeader(r) && currentSec.length > 0) {
                          subSections.push(currentSec);
                          currentSec = [r];
                      } else {
                          currentSec.push(r);
                      }
                  }
                  if (currentSec.length > 0) subSections.push(currentSec);

                  if (subSections.length === 0) {
                      currentPageHtml += flushGroup([headerRow]);
                      currentRowCount += getRowWeight(headerRow) + 1;
                      return;
                  }

                  while (subSections.length > 0) {
                      let rowsForThisPage = [];
                      let availableRows = getMaxRows() - currentRowCount - getRowWeight(headerRow) - 1; // หักลบ Header และขอบว่าง

                      let nextSecWeight = subSections[0].reduce((sum, r) => sum + getRowWeight(r), 0);

                      // ถ้าเหลือบรรทัดว่างน้อยเกินไป (ไม่พอแม้แต่จะใส่หัวข้อ 1 บรรทัด) ให้ขึ้นหน้าใหม่ทันที
                      if (availableRows <= 3 && nextSecWeight > availableRows) {
                          html += currentPageHtml + closePage();
                          isFirstPage = false;
                          pageNum++;
                          currentPageHtml = createPageHeader(isFirstPage, pageNum);
                          currentRowCount = 0;
                          availableRows = getMaxRows() - getRowWeight(headerRow) - 1;
                      }

                      // นำหัวข้อใหญ่ (subSections) มาทยอยหยอดลงกระดาษ
                      while (subSections.length > 0) {
                          let nextSec = subSections[0];
                          let secWeight = nextSec.reduce((sum, r) => sum + getRowWeight(r), 0);
                          
                          if (secWeight <= availableRows) {
                              // ถ้าหัวข้อนี้ใส่พื้นที่ว่างในหน้าปัจจุบันได้พอดี
                              rowsForThisPage.push(...nextSec);
                              availableRows -= secWeight;
                              subSections.shift();
                          } else {
                              // **ถ้าหัวข้อนี้ไม่พอดีกับกระดาษปัจจุบัน**
                              if (rowsForThisPage.length === 0) {
                                  // กรณีหน้ากระดาษว่างๆ แต่หัวข้อยาวมากเกิน 1 หน้าเต็มๆ -> บังคับให้ต้องตัดแบ่ง
                                  let currentW = 0;
                                  let splitIdx = 0;
                                  for (let i = 0; i < nextSec.length; i++) {
                                      const w = getRowWeight(nextSec[i]);
                                      if (currentW + w > availableRows && splitIdx > 0) break;
                                      currentW += w;
                                      splitIdx++;
                                  }
                                  if (splitIdx === 0) splitIdx = 1; // บังคับใส่อย่างน้อย 1 แถว

                                  rowsForThisPage.push(...nextSec.slice(0, splitIdx));
                                  subSections[0] = nextSec.slice(splitIdx);
                              }
                              // **หัวใจหลัก:** หากหน้ากระดาษมีเนื้อหาเก่าอยู่แล้ว และมีหัวข้อใหญ่ตามมาแต่ใส่ไม่พอ จะยกทั้งหัวข้อไป "หน้าถัดไป" ทันที โดยการ break ออกจากลูปนี้
                              break;
                          }
                      }

                      if (rowsForThisPage.length > 0) {
                          currentPageHtml += flushGroup([headerRow, ...rowsForThisPage]);
                          // บวกน้ำหนักความสูงที่คำนวณได้
                          const renderedWeight = rowsForThisPage.reduce((sum, r) => sum + getRowWeight(r), 0);
                          currentRowCount += renderedWeight + getRowWeight(headerRow) + 1; 
                      }

                      // ถ้ายังมีหัวข้อใหญ่ตกค้างอยู่ แปลว่าพื้นที่หมด ต้องขึ้นหน้าใหม่เพื่อประมวลผลต่อ
                      if (subSections.length > 0) {
                          html += currentPageHtml + closePage();
                          isFirstPage = false;
                          pageNum++;
                          currentPageHtml = createPageHeader(isFirstPage, pageNum);
                          currentRowCount = 0;
                      }
                  }
              } else {
                  // ถ้าเป็นตารางสั้นๆ และพื้นที่ไม่พอ ค่อยตัดขึ้นหน้าใหม่
                  if (currentRowCount + groupWeightTotal > getMaxRows()) {
                      html += currentPageHtml + closePage();
                      isFirstPage = false;
                      pageNum++;
                      currentPageHtml = createPageHeader(isFirstPage, pageNum);
                      currentRowCount = 0;
                  }
                  currentPageHtml += flushGroup(group);
                  currentRowCount += groupWeightTotal + 1; // +1 เผื่อระยะช่องไฟใต้ตาราง
              }
          });

          // แนบช่องลงนามท้ายเอกสาร: วางต่อหน้าสุดท้ายถ้าที่พอ ไม่พอก็ขึ้นหน้าใหม่ (กันถูกตัดกลางบล็อก)
          if (signatureHtml) {
              const sigWeight = Math.ceil((signatureHtml.match(/min-width:250px/g) || ['']).length / 2) * 4 + 3;
              if (currentRowCount + sigWeight > getMaxRows()) {
                  html += currentPageHtml + closePage();
                  isFirstPage = false;
                  pageNum++;
                  currentPageHtml = createPageHeader(isFirstPage, pageNum);
                  currentRowCount = 0;
              }
              currentPageHtml += signatureHtml;
          }

          html += currentPageHtml + closePage(); // ปิดหน้าสุดท้าย
          html += `</div>`;
          return html;
      };

      const [assessmentType, setAssessmentType] = useState("");
      const [assessorName, setAssessorName] = useState("");
      const [otherAssessorName, setOtherAssessorName] = useState("");
      const [evaluateeRole, setEvaluateeRole] = useState(""); 
      const [deptType, setDeptType] = useState("");
      const [department, setDepartment] = useState("");
      const [commendation, setCommendation] = useState("");
      const [suggestion, setSuggestion] = useState("");
      const [otherDepartment, setOtherDepartment] = useState("");
      
      const [numPeople, setNumPeople] = useState(1);
      const [activeTab, setActiveTab] = useState("0"); 
      const [completedPeople, setCompletedPeople] = useState({}); 
      const [answers, setAnswers] = useState({ 0: {} });
      
      const [isSubmitting, setIsSubmitting] = useState(false);
      const [isFetchingBackup, setIsFetchingBackup] = useState(false);
      const [hasSubmitted, setHasSubmitted] = useState(false);

      useEffect(() => {
        if (dynamicChecklists && Object.keys(dynamicChecklists).length > 0) {
          if (!assessmentType || !dynamicChecklists[assessmentType]) {
            setAssessmentType(Object.keys(dynamicChecklists)[0]);
          }
        }
      }, [dynamicChecklists, assessmentType]);

      const [popupConfig, setPopupConfig] = useState({ isOpen: false, title: '', message: '', type: 'info', onConfirm: null });

      const showPopup = (config) => setPopupConfig({ ...config, isOpen: true });
      const closePopup = () => setPopupConfig(prev => ({ ...prev, isOpen: false }));

      const currentChecklist = useMemo(() => {
        if (!dynamicChecklists) return [];
        return dynamicChecklists[assessmentType] || [];
      }, [assessmentType, dynamicChecklists]);

      const handleAnswer = (personIndex, questionId, value) => {
        setAnswers(prev => ({ ...prev, [personIndex]: { ...(prev[personIndex] || {}), [questionId]: value } }));
      };

      // --- พิมพ์แบบฟอร์มเปล่าเพื่อใช้สำรวจภาคสนาม (กรอกด้วยมือ) ---
      const buildBlankFormHTML = (type) => {
        const sections = (dynamicChecklists && dynamicChecklists[type]) || [];
        const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const box = '<span style="display:inline-block;width:15px;height:15px;border:1.5px solid #333;border-radius:3px;"></span>';

        // 1) แตกเนื้อหาเป็นรายการแถว พร้อมประเมิน "น้ำหนักความสูง" (แถวข้อความยาวจะกินหลายบรรทัด)
        const items = [];
        sections.forEach(section => {
          items.push({ kind: 'section', title: section.title || '', w: 1 });
          (section.items || []).forEach(it => {
            const len = String(it.text || '').length;
            items.push({ kind: 'item', id: it.id, text: it.text, w: 1 + Math.floor(len / 48) });
          });
        });
        // 2) แบ่งหน้า A4 โดยไม่ตัดกลางแถว (หน้าแรกเผื่อพื้นที่หัวกระดาษ)
        const BUDGET_FIRST = 19, BUDGET_REST = 25;
        const pages = []; let cur = [], used = 0, budget = BUDGET_FIRST;
        items.forEach(r => {
          if (cur.length && used + r.w > budget) { pages.push(cur); cur = []; used = 0; budget = BUDGET_REST; }
          cur.push(r); used += r.w;
        });
        if (cur.length) pages.push(cur);
        if (pages.length === 0) pages.push([]);

        // ส่วนพรรณนาข้อชื่นชม/ข้อเสนอแนะ (เขียนด้วยมือ) วางต่อท้ายหน้าสุดท้าย หรือขึ้นหน้าใหม่ถ้าที่ไม่พอ — ไม่อยู่ในตาราง
        const NOTES_W = 6;
        const lastBudget = pages.length === 1 ? BUDGET_FIRST : BUDGET_REST;
        const lastUsed = pages[pages.length - 1].reduce((s, r) => s + (r.w || 1), 0);
        const notesOwnPage = (lastUsed + NOTES_W) > lastBudget;
        const totalPages = pages.length + (notesOwnPage ? 1 : 0);

        const headRow = `<div class="grow ghead">
            <div class="cell c-id">ข้อ</div>
            <div class="cell c-text">รายการประเมิน</div>
            <div class="cell c-ck">ปฏิบัติ</div>
            <div class="cell c-ck">ไม่ปฏิบัติ</div>
            <div class="cell c-ck">NA</div>
          </div>`;
        const nlines = (n) => Array.from({ length: n }).map(() => '<div class="nline"></div>').join('');
        const renderRows = (rows) => rows.map(r => r.kind === 'section'
          ? `<div class="grow"><div class="cell c-sec">${esc(r.title)}</div></div>`
          : `<div class="grow">
              <div class="cell c-id">${esc(r.id)}</div>
              <div class="cell c-text">${esc(r.text)}</div>
              <div class="cell c-ck">${box}</div>
              <div class="cell c-ck">${box}</div>
              <div class="cell c-ck">${box}</div>
            </div>`
        ).join('');
        // พรรณนา (ไม่ใช่ตาราง) — หัวข้อหนา + บรรทัดเส้นประให้เขียนด้วยมือ
        const notesHTML = `<div class="notes">
            <div class="nh">ข้อชื่นชม</div>${nlines(3)}
            <div class="nh">ข้อเสนอแนะ</div>${nlines(3)}
          </div>`;
        const header = `<h1>แบบประเมินและกำกับติดตามมาตรฐาน IC ด้านการพยาบาล</h1>
          <div class="sub">โรงพยาบาลศรีสังวรสุโขทัย &nbsp;|&nbsp; แบบประเมิน: <b>${esc(type)}</b></div>
          <div class="info">
            หน่วยงาน <span class="fill" style="min-width:180px;"></span> &nbsp;&nbsp; ประเภท <span class="fill" style="min-width:90px;"></span><br>
            ผู้ประเมิน <span class="fill" style="min-width:170px;"></span> &nbsp;&nbsp; วันที่ <span class="fill" style="min-width:120px;"></span> &nbsp;&nbsp; จำนวนผู้รับประเมิน <span class="fill" style="min-width:60px;"></span> คน/เหตุการณ์
          </div>`;
        const pageDivs = pages.map((rows, i) => {
          const isLast = i === pages.length - 1;
          return `<div class="pdf-page">
            ${i === 0 ? header : ''}
            <div class="gtable">${headRow}${renderRows(rows)}</div>
            ${(isLast && !notesOwnPage) ? notesHTML : ''}
            <div class="pageno">หน้า ${i + 1}/${totalPages}</div>
          </div>`;
        }).join('') + (notesOwnPage ? `<div class="pdf-page">
            ${notesHTML}
            <div class="pageno">หน้า ${totalPages}/${totalPages}</div>
          </div>` : '');

        return `<!DOCTYPE html><html lang="th"><head><meta charset="utf-8"><title>แบบฟอร์มเปล่า - ${esc(type)}</title>
          <style>
            @page { size: A4; margin: 0; }
            * { font-family: 'TH Sarabun PSK','TH SarabunPSK','Sarabun',sans-serif; box-sizing:border-box; color:#000 !important; }
            html, body { margin:0; padding:0; }
            body { background:#94a3b8; font-size:22px; }
            .pdf-page { width:794px; min-height:1123px; background:#fff; margin:16px auto; padding:34px 40px 48px; box-shadow:0 3px 10px rgba(0,0,0,.25); position:relative; }
            h1 { font-size:22px; font-weight:bold; text-align:center; margin:0 0 4px; }
            .sub { text-align:center; font-size:22px; margin:0 0 12px; }
            .info { margin:8px 0 14px; font-size:22px; line-height:2; }
            .fill { border-bottom:1px dotted #000; display:inline-block; }
            .gtable { border-top:1px solid #333; border-left:1px solid #333; }
            .grow { display:flex; align-items:stretch; break-inside:avoid; page-break-inside:avoid; }
            .cell { display:flex; align-items:center; padding:6px 8px; font-size:22px; border-right:1px solid #333; border-bottom:1px solid #333; min-height:40px; line-height:1.35; }
            .c-id { flex:0 0 8%; justify-content:center; text-align:center; }
            .c-text { flex:1 1 auto; min-width:0; }
            .c-ck { flex:0 0 12%; justify-content:center; }
            .ghead .cell { background:#e5e7eb; font-weight:bold; justify-content:center; text-align:center; -webkit-print-color-adjust:exact; print-color-adjust:exact; }
            .c-sec { flex:1 1 auto; background:#eef2f7; font-weight:bold; -webkit-print-color-adjust:exact; print-color-adjust:exact; }
            .notes { margin-top:18px; }
            .nh { font-weight:bold; font-size:22px; margin:14px 0 8px; }
            .notes .nh:first-child { margin-top:0; }
            .nline { border-bottom:1px dotted #000; height:32px; }
            .box { flex:0 0 auto; width:16px; height:16px; border:1.5px solid #333; border-radius:3px; }
            .pageno { position:absolute; bottom:14px; right:40px; font-size:16px; }
            @media print {
              body { background:#fff; }
              .pdf-page { width:auto; min-height:auto; margin:0; box-shadow:none; padding:12mm; page-break-after:always; }
              .pdf-page:last-child { page-break-after:auto; }
            }
          </style></head><body>${pageDivs}</body></html>`;
      };

      // เปิดพรีวิวแบบฟอร์มเปล่า (ผู้ใช้เลือก บันทึก PDF หรือ สั่งพิมพ์ ได้)
      const printBlankForm = (type) => {
        setBlankFormPreview({ isOpen: true, type, html: buildBlankFormHTML(type) });
      };

      const doBlankFormPrint = () => {
        const iframe = blankFormIframeRef.current;
        if (!iframe || !iframe.contentWindow) return;
        try { iframe.contentWindow.focus(); iframe.contentWindow.print(); } catch (e) { console.error(e); }
      };

      // ดาวน์โหลดไฟล์ PDF ตรง ๆ (ใช้ได้บนมือถือ/แท็บเล็ต) เรนเดอร์ทีละหน้า A4 แบบ fit-to-page
      const doBlankFormSavePDF = async () => {
        const iframe = blankFormIframeRef.current;
        if (!iframe || !iframe.contentWindow || !window.html2canvas || !window.jspdf) {
          showPopup({ title: 'ยังโหลดไม่เสร็จ', message: 'ไลบรารีสร้าง PDF กำลังโหลด กรุณาลองใหม่อีกครั้งในอีกสักครู่', type: 'error' });
          return;
        }
        setIsGeneratingPDF(true);
        try {
          const doc = iframe.contentWindow.document;
          const pagesEls = doc.querySelectorAll('.pdf-page');
          const { jsPDF } = window.jspdf;
          const pdf = new jsPDF('p', 'mm', 'a4');
          const pw = pdf.internal.pageSize.getWidth();
          const ph = pdf.internal.pageSize.getHeight();
          for (let i = 0; i < pagesEls.length; i++) {
            if (i > 0) pdf.addPage();
            const el = pagesEls[i];
            const oShadow = el.style.boxShadow, oMargin = el.style.margin;
            el.style.boxShadow = 'none'; el.style.margin = '0';
            const canvas = await window.html2canvas(el, { scale: 2, useCORS: true, backgroundColor: '#ffffff' });
            el.style.boxShadow = oShadow; el.style.margin = oMargin;
            const imgData = canvas.toDataURL('image/jpeg', 0.95);
            const ratio = Math.min(pw / canvas.width, ph / canvas.height);
            const w = canvas.width * ratio, h = canvas.height * ratio;
            pdf.addImage(imgData, 'JPEG', (pw - w) / 2, 0, w, h);
          }
          pdf.save(`แบบฟอร์มเปล่า_${blankFormPreview.type || 'IC'}.pdf`);
        } catch (err) {
          console.error(err);
          showPopup({ title: 'เกิดข้อผิดพลาด', message: 'บันทึก PDF ไม่สำเร็จ ลองใช้ปุ่ม "สั่งพิมพ์" แล้วเลือก "บันทึกเป็น PDF" แทนได้ครับ', type: 'error' });
        }
        setIsGeneratingPDF(false);
      };

      const handleCompletePerson = (pIndex) => {
        const pAnswers = answers[pIndex] || {};
        const missingItems = [];
        currentChecklist.forEach(section => { section.items.forEach(item => { if (!pAnswers[item.id]) missingItems.push(item.id); }); });

        if (missingItems.length > 0) {
          const maxShow = 5;
          const missingMsg = missingItems.slice(0, maxShow).join(", ") + (missingItems.length > maxShow ? ` และอื่นๆ อีก ${missingItems.length - maxShow} ข้อ` : "");
          showPopup({ title: 'ข้อมูลไม่ครบถ้วน', message: `กรุณาประเมินให้ครบทุกข้อสำหรับ คนที่/เหตุการณ์ที่ ${pIndex + 1} ก่อนยืนยันข้อมูล\n\nยังไม่ได้ประเมินข้อ:\n${missingMsg}`, type: 'error' });
          return;
        }
        setCompletedPeople(prev => ({ ...prev, [pIndex]: true }));
        if (pIndex < numPeople - 1) setActiveTab((pIndex + 1).toString());
        else setActiveTab("summary");
      };

      const handleNewAssessment = () => {
        setAnswers({ 0: {} }); setHasSubmitted(false); setActiveTab("0");
        setNumPeople(1); setCompletedPeople({}); setDepartment(""); setOtherDepartment("");
        setEvaluateeRole(""); setOtherAssessorName(""); setCommendation(""); setSuggestion(""); window.scrollTo(0, 0);
      };

      const handleTabChangeToSummary = () => {
        const confirmedCount = Object.keys(completedPeople).length;
        if (confirmedCount < numPeople) {
            showPopup({ title: 'ยังยืนยันข้อมูลไม่ครบ', message: `คุณกดยืนยันข้อมูลไปแล้ว ${confirmedCount} จาก ${numPeople} คน/เหตุการณ์\n\nแน่ใจหรือไม่ว่าต้องการดูภาพรวมหน่วยงาน?`, type: 'confirm', onConfirm: () => setActiveTab("summary") });
        } else { setActiveTab("summary"); }
      };

      const handleDeleteRecord = (recordToDelete) => {
        showPopup({
          title: 'ยืนยันการลบข้อมูล', message: `ลบประวัติการประเมินของ ${recordToDelete.department}?\n(ลบจาก Google Sheet ทันที ไม่สามารถกู้คืนได้)`, type: 'confirm',
          onConfirm: async () => {
            setIsFetchingBackup(true); 
            if (GOOGLE_SCRIPT_URL && GOOGLE_SCRIPT_URL !== "YOUR_WEB_APP_URL_HERE") {
              try {
                const payload = { action: 'delete', id: recordToDelete.id, timestampStr: recordToDelete.timestampStr, department: recordToDelete.department };
                await fetch(GOOGLE_SCRIPT_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
                await new Promise(resolve => setTimeout(resolve, 1500));
              } catch (error) { console.error("Error deleting:", error); }
            }
            setHospitalRecords(prev => prev.filter(record => record.id !== recordToDelete.id));
            setIsFetchingBackup(false);
            showPopup({ title: 'ลบสำเร็จ', message: 'ลบข้อมูลรายการนี้ออกจากระบบเรียบร้อยแล้ว', type: 'info' });
          }
        });
      };

      // --- แอดมินแก้ไขข้อมูลทั่วไป + คะแนน/ผลรายข้อ ของรายการประเมิน (บันทึกกลับ Google Sheet) ---
      const [editRecord, setEditRecord] = useState(null);
      const [editForm, setEditForm] = useState(null);
      const [isSavingEdit, setIsSavingEdit] = useState(false);
      const [showItemEditor, setShowItemEditor] = useState(false);

      const openEditRecord = (r) => {
        // ดึงคะแนนที่บันทึกไว้ต่อข้อ (จาก id) เพื่อเติมค่าลงในโครงแบบประเมิน
        const saved = {};
        (r.overallSummaryData?.aggSectionScores || []).forEach(sec => (sec.items || []).forEach(it => { saved[String(it.id)] = { done: parseInt(it.done) || 0, notDone: parseInt(it.notDone) || 0, na: parseInt(it.na) || 0 }; }));
        // สร้างจากแบบประเมินจริง (dynamicChecklists) เพื่อให้แสดง "ครบทุกข้อ" ไม่ถูกตัด แล้วเติมคะแนนจากที่บันทึกไว้
        const checklist = (dynamicChecklists && dynamicChecklists[r.assessmentType]) || null;
        let secs;
        if (checklist && checklist.length) {
          secs = checklist.map(section => ({
            id: section.id, title: section.title,
            items: (section.items || []).map(it => { const s = saved[String(it.id)] || {}; return { id: it.id, text: it.text, done: s.done || 0, notDone: s.notDone || 0, na: s.na || 0 }; })
          }));
        } else {
          secs = (r.overallSummaryData?.aggSectionScores || []).map(sec => ({
            id: sec.id, title: sec.title,
            items: (sec.items || []).map(it => ({ id: it.id, text: it.text, done: parseInt(it.done) || 0, notDone: parseInt(it.notDone) || 0, na: parseInt(it.na) || 0 }))
          }));
        }
        setShowItemEditor(false);
        setEditRecord(r);
        setEditForm({
          assessmentType: r.assessmentType || '', deptType: r.deptType || '', department: r.department || '',
          evaluateeRole: r.evaluateeRole || '', assessorName: r.assessorName || '', numPeople: r.numPeople || 1,
          commendation: r.commendation || '', suggestion: r.suggestion || '', sections: secs,
        });
      };
      const closeEditRecord = () => { if (isSavingEdit) return; setEditRecord(null); setEditForm(null); };

      const setItemVal = (secIdx, itIdx, key, val) => {
        setEditForm(f => {
          const sections = f.sections.map(s => ({ ...s, items: s.items.map(i => ({ ...i })) }));
          sections[secIdx].items[itIdx][key] = Math.max(0, parseInt(val) || 0);
          return { ...f, sections };
        });
      };
      // ตั้งค่าแบบเลือกเดียว (ใช้เมื่อจำนวนผู้รับประเมิน = 1): ปฏิบัติ/ไม่ปฏิบัติ/NA
      const setItemChoice = (secIdx, itIdx, choice) => {
        setEditForm(f => {
          const sections = f.sections.map(s => ({ ...s, items: s.items.map(i => ({ ...i })) }));
          const it = sections[secIdx].items[itIdx];
          it.done = choice === 'DONE' ? 1 : 0; it.notDone = choice === 'NOT_DONE' ? 1 : 0; it.na = choice === 'NA' ? 1 : 0;
          return { ...f, sections };
        });
      };

      // คำนวณสรุปคะแนนใหม่จากผลรายข้อที่แก้ไข (NA ไม่นับในตัวหาร)
      const recomputeSummary = (sections, assessmentType) => {
        let gFull = 0, gEarned = 0, gDone = 0, gNotDone = 0, gNa = 0;
        const aggSectionScores = sections.map(sec => {
          let sFull = 0, sEarned = 0;
          const items = sec.items.map(it => {
            const done = parseInt(it.done) || 0, notDone = parseInt(it.notDone) || 0, na = parseInt(it.na) || 0;
            const total = done + notDone;
            sFull += total; sEarned += done; gDone += done; gNotDone += notDone; gNa += na;
            return { id: it.id, text: it.text, earned: done, total, done, notDone, na, percent: total > 0 ? ((done / total) * 100).toFixed(0) : 0 };
          });
          gFull += sFull; gEarned += sEarned;
          return { id: sec.id, title: sec.title, fullScore: sFull, earnedScore: sEarned, percentage: sFull > 0 ? ((sEarned / sFull) * 100).toFixed(2) : 0, items };
        });
        const grandSummary = { fullScore: gFull, earnedScore: gEarned, percentage: gFull > 0 ? ((gEarned / gFull) * 100).toFixed(2) : 0, done: gDone, notDone: gNotDone, na: gNa };
        const { mapping, keys } = getBundleMappingForType(assessmentType);
        const aggBundleScores = {};
        keys.forEach(key => {
          let bE = 0, bT = 0;
          mapping[key].items.forEach(itemId => aggSectionScores.forEach(sec => { const it = sec.items.find(i => String(i.id) === String(itemId).trim()); if (it) { bE += it.done; bT += it.done + it.notDone; } }));
          aggBundleScores[key] = { earned: bE, total: bT, percent: bT > 0 ? ((bE / bT) * 100).toFixed(0) : 0 };
        });
        const uniq = new Set(); Object.values(mapping).forEach(c => c.items.forEach(i => uniq.add(String(i).trim())));
        let oE = 0, oT = 0; uniq.forEach(itemId => aggSectionScores.forEach(sec => { const it = sec.items.find(i => String(i.id) === itemId); if (it) { oE += it.done; oT += it.done + it.notDone; } }));
        aggBundleScores.OVERALL = { earned: oE, total: oT, percent: oT > 0 ? ((oE / oT) * 100).toFixed(0) : 0 };
        return { aggSectionScores, grandSummary, aggBundleScores };
      };

      const editLivePercent = useMemo(() => {
        if (!editForm || !editForm.sections) return null;
        return recomputeSummary(editForm.sections, editForm.assessmentType).grandSummary.percentage;
      }, [editForm]);

      const handleUpdateRecord = async () => {
        if (!editRecord || !editForm) return;
        if (!String(editForm.department).trim()) { showPopup({ title: 'ข้อมูลไม่ครบ', message: 'กรุณาระบุหน่วยงาน', type: 'error' }); return; }
        setIsSavingEdit(true);
        const numPeople = parseInt(editForm.numPeople) || editRecord.numPeople;
        const hasItemData = editForm.sections && editForm.sections.some(s => s.items && s.items.length > 0);
        const newSummary = hasItemData ? recomputeSummary(editForm.sections, editForm.assessmentType) : editRecord.overallSummaryData;
        const updated = { ...editRecord, assessmentType: editForm.assessmentType, deptType: editForm.deptType, department: editForm.department, evaluateeRole: editForm.evaluateeRole, assessorName: editForm.assessorName, numPeople, commendation: editForm.commendation, suggestion: editForm.suggestion, overallSummaryData: newSummary };
        // สร้างสรุปผลรายข้อสำหรับคอลัมน์ "ข้อ X" ในชีต
        const itemCells = {};
        if (hasItemData) newSummary.aggSectionScores.forEach(sec => sec.items.forEach(it => { itemCells['ข้อ ' + it.id] = `ปฏิบัติ ${it.done} · ไม่ปฏิบัติ ${it.notDone} · NA ${it.na}`; }));
        if (GOOGLE_SCRIPT_URL && GOOGLE_SCRIPT_URL !== "YOUR_WEB_APP_URL_HERE") {
          try {
            const payload = {
              action: 'update', id: editRecord.id, timestampStr: editRecord.timestampStr,
              assessmentType: updated.assessmentType, assessorName: updated.assessorName,
              deptType: updated.deptType, department: updated.department, evaluateeRole: updated.evaluateeRole,
              numPeople, commendation: updated.commendation, suggestion: updated.suggestion,
              totalFullScore: newSummary?.grandSummary?.fullScore, totalEarnedScore: newSummary?.grandSummary?.earnedScore, percentage: newSummary?.grandSummary?.percentage,
              itemCells: hasItemData ? itemCells : null,
              fullDataJSON: JSON.stringify(updated)
            };
            await fetch(GOOGLE_SCRIPT_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
            await new Promise(res => setTimeout(res, 1500));
          } catch (e) { console.error("Error updating record:", e); }
        }
        setHospitalRecords(prev => prev.map(rec => rec.id === editRecord.id ? updated : rec));
        setIsSavingEdit(false);
        setEditRecord(null); setEditForm(null);
        showPopup({ title: 'บันทึกสำเร็จ', message: 'แก้ไขข้อมูลรายการนี้เรียบร้อยแล้ว (อัปเดตในระบบและ Google Sheet)', type: 'info' });
      };

      const handleDeleteAllRecords = () => {
        showPopup({
          title: 'ยืนยันการล้างประวัติทั้งหมด', message: 'คำเตือน: คุณแน่ใจหรือไม่ว่าต้องการล้างประวัติทั้งหมด?\n(ข้อมูลจะถูกลบออกจาก Google Sheet ถาวร และไม่สามารถกู้คืนได้!)', type: 'confirm',
          onConfirm: async () => {
            setIsFetchingBackup(true); 
            if (GOOGLE_SCRIPT_URL && GOOGLE_SCRIPT_URL !== "YOUR_WEB_APP_URL_HERE") {
              try {
                const payload = { action: 'deleteAll' };
                await fetch(GOOGLE_SCRIPT_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
                await new Promise(resolve => setTimeout(resolve, 1000));
              } catch (error) { console.error("Error deleting all:", error); }
            }
            setHospitalRecords([]); setIsFetchingBackup(false);
            showPopup({ title: 'ล้างข้อมูลสำเร็จ', message: 'ลบประวัติการประเมินทั้งหมดเรียบร้อยแล้ว', type: 'info' });
          }
        });
      };

      const getScoreLevelColor = (percent) => {
        const p = parseFloat(percent);
        if (isNaN(p)) return { rowBg: 'bg-gray-50 print:bg-gray-50', bar: 'bg-gray-300 print:bg-gray-300', text: 'text-gray-500' };
        if (p >= 80) return { rowBg: 'bg-[#8ab278]/10 border-l-4 border-[#8ab278] hover:bg-[#8ab278]/20 print:bg-green-50 print:border-green-500', bar: 'bg-[#8ab278]', text: 'text-[#4d6b40] print:text-green-700 font-bold' };
        if (p >= 60) return { rowBg: 'bg-[#e9c460]/10 border-l-4 border-[#e9c460] hover:bg-[#e9c460]/20 print:bg-yellow-50 print:border-yellow-400', bar: 'bg-[#e9c460]', text: 'text-[#9c750e] print:text-yellow-700 font-bold' };
        return { rowBg: 'bg-[#f1a164]/10 border-l-4 border-[#f1a164] hover:bg-[#f1a164]/20 print:bg-red-50 print:border-red-500', bar: 'bg-[#f1a164]', text: 'text-[#bd570d] print:text-red-700 font-bold' };
      };

      const handleFetchBackup = (isAuto = false, isSilent = false) => {
          const proceedFetch = async () => {
              setIsFetchingBackup(true);
              try {
                  const res = await fetch(GOOGLE_SCRIPT_URL + "?action=getData");
                  if (!res.ok) throw new Error("Status: " + res.status);
                  const result = await res.json();
                  if (result.status === 'success' && result.data) {
                      const rows = result.data;
                      if (!Array.isArray(rows) || rows.length <= 1) {
                          if (!isAuto && !isSilent) showPopup({ title: 'ไม่พบข้อมูล', message: 'ไม่มีข้อมูลใน Google Sheet', type: 'info' });
                          return;
                      }
                      const headers = rows[0].map(h => String(h).trim().toLowerCase());
                      const idxTime = headers.findIndex(h => h.includes('วัน') || h.includes('เวลา') || h.includes('timestamp'));
                      const idxType = headers.findIndex(h => h.includes('ประเภทแบบประเมิน'));
                      const idxAssessor = headers.findIndex(h => h.includes('ผู้ประเมิน'));
                      const idxDeptType = headers.findIndex(h => h.includes('ประเภทหน่วยงาน'));
                      const idxDept = headers.findIndex(h => h.includes('หน่วยงานที่รับ'));
                      const idxNumP = headers.findIndex(h => h.includes('จำนวนผู้'));
                      const idxFull = headers.findIndex(h => h.includes('คะแนนเต็ม'));
                      const idxEarn = headers.findIndex(h => h.includes('คะแนนที่ได้'));
                      const idxPerc = headers.findIndex(h => h.includes('ร้อยละ'));
                      const idxRole = headers.findIndex(h => h.includes('ตำแหน่ง'));
                      let idxJson = headers.findIndex(h => h.includes('json') || h.includes('ข้อมูลดิบ'));

                      // กันหัวตารางกับข้อมูลเลื่อนคอลัมน์ไม่ตรงกัน (เช่น มีคอลัมน์แทรก/เปลี่ยนชื่อหัวตาราง):
                      // ตรวจว่าคอลัมน์ JSON ที่อิงจากหัวตารางมีข้อมูล JSON จริงหรือไม่ ถ้าไม่ ให้ค้นหาตำแหน่งจากข้อมูลจริง
                      const _looksJson = (c) => typeof c === 'string' && c.trim().charAt(0) === '{' && c.includes('"');
                      if (rows.length > 1) {
                          const _headerColHasJson = idxJson >= 0 && rows.some((r, i) => i > 0 && Array.isArray(r) && _looksJson(r[idxJson]));
                          if (!_headerColHasJson) {
                              const sampleRow = rows.find((r, i) => i > 0 && Array.isArray(r) && r.some(_looksJson));
                              if (sampleRow) { const di = sampleRow.findIndex(_looksJson); if (di !== -1) idxJson = di; }
                          }
                      }
                      if (idxJson === -1) idxJson = headers.length - 1;

                      const newRecords = [];
                      for (let i = 1; i < rows.length; i++) {
                          const row = rows[i];
                          if (!row || !Array.isArray(row) || row.join("").trim() === "") continue;
                          let record = null;
                          if (idxJson >= 0 && row[idxJson]) { try { record = JSON.parse(row[idxJson]); } catch(e) {} }
                          if (!record) record = {};
                          
                          const rowTimeStr = idxTime >= 0 ? row[idxTime] : null;
                          record.id = record.id || (rowTimeStr ? new Date(rowTimeStr).getTime() : (Date.now() + i));
                          if (isNaN(record.id)) record.id = Date.now() + i;
                          record.timestampStr = rowTimeStr || new Date(record.id).toLocaleString('th-TH');
                          record.assessmentType = record.assessmentType || (idxType >= 0 ? row[idxType] : '-');
                          record.assessorName = record.assessorName || (idxAssessor >= 0 ? row[idxAssessor] : '-');
                          record.deptType = record.deptType || (idxDeptType >= 0 ? row[idxDeptType] : '-');
                          record.department = record.department || (idxDept >= 0 ? row[idxDept] : '-');
                          record.numPeople = record.numPeople || (idxNumP >= 0 ? parseInt(row[idxNumP]) : 1);
                          record.evaluateeRole = record.evaluateeRole || (idxRole >= 0 ? row[idxRole] : '');
                          
                          if (!record.overallSummaryData) {
                              record.overallSummaryData = {
                                  grandSummary: { fullScore: parseFloat(idxFull >= 0 ? row[idxFull] : 0) || 0, earnedScore: parseFloat(idxEarn >= 0 ? row[idxEarn] : 0) || 0, percentage: parseFloat(idxPerc >= 0 ? row[idxPerc] : 0) || 0, done: 0, notDone: 0, na: 0 },
                                  aggSectionScores: [], aggBundleScores: { OVERALL: { percent: parseFloat(idxPerc >= 0 ? row[idxPerc] : 0) || 0, earned: 0, total: 0 } }
                              };
                          }
                          // ข้ามแถวขยะ (ไม่มีข้อมูลจริง): ทั้งแบบประเมินและหน่วยงานว่าง/เป็น '-' และไม่มีผลรายข้อ
                          const _empty = (v) => !v || String(v).trim() === '' || String(v).trim() === '-';
                          const _hasItems = !!(record.overallSummaryData && record.overallSummaryData.aggSectionScores && record.overallSummaryData.aggSectionScores.length);
                          if (_empty(record.assessmentType) && _empty(record.department) && !_hasItems) continue;
                          newRecords.push(record);
                      }
                      setHospitalRecords(newRecords);
                      if (!isAuto && !isSilent) showPopup({ title: 'สำเร็จ', message: `ดึงข้อมูลประวัติจำนวน ${newRecords.length} รายการ เรียบร้อยแล้ว`, type: 'info' });
                  } else {
                      if (!isAuto && !isSilent) showPopup({ title: 'เกิดข้อผิดพลาด', message: 'ดึงข้อมูลไม่สำเร็จ', type: 'error' });
                  }
              } catch(err) {
                  console.error("Fetch Backup Error:", err);
                  if (!isAuto && !isSilent) showPopup({ title: 'เชื่อมต่อล้มเหลว', message: 'ไม่สามารถดึงข้อมูลได้', type: 'error' });
              } finally { setIsFetchingBackup(false); }
          };

          if (isAuto) proceedFetch();
          else showPopup({ title: 'ดึงข้อมูลจาก Cloud', message: 'ระบบจะดึงประวัติการประเมินจาก Google Sheet ทุกแถวมาทับข้อมูลเดิมในเครื่องนี้ ต้องการดำเนินการต่อหรือไม่?', type: 'confirm', onConfirm: proceedFetch });
      };

      // ดึงข้อมูลจาก Cloud อัตโนมัติ "ครั้งเดียว" ตอนเข้าหน้าที่ต้องใช้ข้อมูล — ป้องกันการรีเฟรชซ้ำ
      // ที่ทำให้หน้ารีเซ็ต (remount) จนแท็บย่อย/ตัวกรองในหน้าประวัติ "เด้ง" ระหว่างใช้งาน
      // (ถ้าต้องการข้อมูลล่าสุดอีกครั้ง ใช้ปุ่ม "ดึงข้อมูลจาก Cloud" ในหน้าประวัติ)
      const didAutoFetchRef = useRef(false);
      useEffect(() => {
         if (didAutoFetchRef.current) return;
         const needsData = viewMode === 'hospital' || viewMode === 'icn' || (viewMode === 'history' && isHistoryAuthenticated);
         if (needsData) { didAutoFetchRef.current = true; handleFetchBackup(true, true); }
      }, [viewMode, isHistoryAuthenticated]);

      const allPersonScores = useMemo(() => {
        const scoresArray = [];
        const { mapping: mappingToUse, keys: keysToUse } = getBundleMappingForType(assessmentType);

        for (let p = 0; p < numPeople; p++) {
          const pAnswers = answers[p] || {};
          const sectionScores = currentChecklist.map(section => {
            let totalQuestions = section.items.length; let earned = 0;
            section.items.forEach(item => {
              const ans = pAnswers[item.id];
              if (ans === 'DONE') earned++; else if (ans === 'NA') totalQuestions--; 
            });
            return { id: section.id, fullScore: totalQuestions, earnedScore: earned, percentage: totalQuestions > 0 ? ((earned / totalQuestions) * 100).toFixed(2) : 0 };
          });

          let totalFull = 0, totalEarned = 0;
          sectionScores.forEach(sec => { totalFull += sec.fullScore; totalEarned += sec.earnedScore; });
          const totalSummary = { fullScore: totalFull, earnedScore: totalEarned, percentage: totalFull > 0 ? ((totalEarned / totalFull) * 100).toFixed(2) : 0 };

          const bundleScores = {};
          keysToUse.forEach((key) => {
            let earned = 0, total = 0;
            mappingToUse[key].items.forEach(itemId => {
              const ans = pAnswers[itemId];
              if (ans === 'DONE') { earned++; total++; } else if (ans === 'NOT_DONE') { total++; }
            });
            bundleScores[key] = { earned, total, percent: total > 0 ? ((earned/total)*100).toFixed(2) : 0 };
          });

          const uniqueBundleItems = new Set();
          Object.values(mappingToUse).forEach(c => c.items.forEach(i => uniqueBundleItems.add(i)));
          let overallEarned = 0, overallTotal = 0;
          uniqueBundleItems.forEach(itemId => {
             const ans = pAnswers[itemId];
             if (ans === 'DONE') { overallEarned++; overallTotal++; } else if (ans === 'NOT_DONE') { overallTotal++; }
          });
          bundleScores.OVERALL = { earned: overallEarned, total: overallTotal, percent: overallTotal > 0 ? ((overallEarned/overallTotal)*100).toFixed(2) : 0 };
          scoresArray.push({ sectionScores, totalSummary, bundleScores });
        }
        return { scoresArray, mappingToUse, keysToUse };
      }, [answers, currentChecklist, numPeople, assessmentType]);

      const overallSummaryData = useMemo(() => {
        const aggSectionScores = currentChecklist.map(section => {
          let secEarned = 0, secTotal = 0;
          const itemsAgg = section.items.map(item => {
              let itemEarned = 0, itemTotal = numPeople, itemDone = 0, itemNotDone = 0, itemNA = 0;
              for(let p=0; p<numPeople; p++) {
                const ans = (answers[p] || {})[item.id];
                if (ans === 'DONE') { itemEarned++; itemDone++; }
                else if (ans === 'NOT_DONE') { itemNotDone++; }
                else if (ans === 'NA') { itemTotal--; itemNA++; } 
              }
              secEarned += itemEarned; secTotal += itemTotal;
              return { id: item.id, text: item.text, earned: itemEarned, total: itemTotal, percent: itemTotal > 0 ? ((itemEarned/itemTotal)*100).toFixed(2) : 0, done: itemDone, notDone: itemNotDone, na: itemNA };
          });
          return { id: section.id, title: section.title, fullScore: secTotal, earnedScore: secEarned, percentage: secTotal > 0 ? ((secEarned/secTotal)*100).toFixed(2) : 0, items: itemsAgg };
        });

        let grandTotalFull = 0, grandTotalEarned = 0, grandDone = 0, grandNotDone = 0, grandNA = 0;
        aggSectionScores.forEach(sec => { 
           sec.items.forEach(item => { 
               grandTotalEarned += item.done;
               grandTotalFull += (item.done + item.notDone);
               grandDone += item.done; 
               grandNotDone += item.notDone; 
               grandNA += item.na; 
           });
           sec.fullScore = sec.items.reduce((acc, item) => acc + (item.done + item.notDone), 0);
           sec.earnedScore = sec.items.reduce((acc, item) => acc + item.done, 0);
           sec.percentage = sec.fullScore > 0 ? ((sec.earnedScore / sec.fullScore) * 100).toFixed(2) : 0;
        });
        const grandSummary = { fullScore: grandTotalFull, earnedScore: grandTotalEarned, percentage: grandTotalFull > 0 ? ((grandTotalEarned/grandTotalFull)*100).toFixed(2) : 0, done: grandDone, notDone: grandNotDone, na: grandNA };

        const mappingToUse = allPersonScores.mappingToUse;
        const keysToUse = allPersonScores.keysToUse;
        const aggBundleScores = {};

        keysToUse.forEach(key => {
          let bEarned = 0, bTotal = 0;
          mappingToUse[key].items.forEach(itemId => {
              for(let p=0; p<numPeople; p++) {
                const ans = (answers[p] || {})[itemId];
                if (ans === 'DONE') { bEarned++; bTotal++; } else if (ans === 'NOT_DONE') { bTotal++; }
              }
          });
          aggBundleScores[key] = { earned: bEarned, total: bTotal, percent: bTotal > 0 ? ((bEarned/bTotal)*100).toFixed(2) : 0 };
        });

        const uniqueBundleItems = new Set();
        Object.values(mappingToUse).forEach(c => c.items.forEach(i => uniqueBundleItems.add(i)));
        let obEarned = 0, obTotal = 0;
        uniqueBundleItems.forEach(itemId => {
          for(let p=0; p<numPeople; p++) {
              const ans = (answers[p] || {})[itemId];
              if (ans === 'DONE') { obEarned++; obTotal++; } else if (ans === 'NOT_DONE') { obTotal++; }
          }
        });
        aggBundleScores.OVERALL = { earned: obEarned, total: obTotal, percent: obTotal > 0 ? ((obEarned/obTotal)*100).toFixed(2) : 0 };
        return { aggSectionScores, grandSummary, aggBundleScores };
      }, [answers, currentChecklist, numPeople, allPersonScores]);

      const handleSubmit = async () => {
        if (!assessorName) { showPopup({ title: 'ข้อมูลไม่ครบถ้วน', message: "กรุณาระบุชื่อผู้ประเมิน", type: 'error' }); return; }
        if (assessorName === 'อื่นๆ' && !otherAssessorName) { showPopup({ title: 'ข้อมูลไม่ครบถ้วน', message: "กรุณาระบุชื่อผู้ประเมินอื่นๆ", type: 'error' }); return; }
        if ((assessmentType === '5 Moment' || assessmentType === '7 Step') && !evaluateeRole) { showPopup({ title: 'ข้อมูลไม่ครบถ้วน', message: "กรุณาเลือกตำแหน่งผู้รับการประเมิน", type: 'error' }); return; }
        if (!deptType) { showPopup({ title: 'ข้อมูลไม่ครบถ้วน', message: "กรุณาเลือกประเภทหน่วยงาน", type: 'error' }); return; }
        if (!department) { showPopup({ title: 'ข้อมูลไม่ครบถ้วน', message: "กรุณาระบุหน่วยงานที่รับการประเมิน", type: 'error' }); return; }
        if (department === 'อื่นๆ' && !otherDepartment) { showPopup({ title: 'ข้อมูลไม่ครบถ้วน', message: "กรุณาระบุชื่อหน่วยงานอื่นๆ", type: 'error' }); return; }

        let missingDetails = [];
        for (let p = 0; p < numPeople; p++) {
          const pAnswers = answers[p] || {};
          currentChecklist.forEach(section => {
            section.items.forEach(item => { if (!pAnswers[item.id]) missingDetails.push(`คนที่/เหตุการณ์ที่ ${p + 1} (ข้อ ${item.id})`); });
          });
        }

        if (missingDetails.length > 0) {
          const maxShow = 5;
          const missingMsg = missingDetails.slice(0, maxShow).join("\n") + (missingDetails.length > maxShow ? `\n...และอื่นๆ อีก ${missingDetails.length - maxShow} รายการ` : "");
          showPopup({ title: 'ข้อมูลไม่ครบถ้วน', message: `กรุณาประเมินให้ครบทุกคนและทุกข้อก่อนบันทึกข้อมูล\n\nรายการที่ขาดหาย:\n${missingMsg}`, type: 'error' });
          return;
        }

        setIsSubmitting(true);
        const deptName = department === 'อื่นๆ' ? otherDepartment : department;
        const finalAssessorName = assessorName === 'อื่นๆ' ? otherAssessorName : assessorName;

        const newRecord = { id: Date.now(), assessmentType, deptType, department: deptName, numPeople, overallSummaryData, assessorName: finalAssessorName, evaluateeRole, commendation, suggestion };
        const payload = {
          timestamp: new Date().toLocaleString('th-TH'), assessmentType, assessorName: finalAssessorName, evaluateeRole, deptType, department: deptName, numPeople,
          totalFullScore: overallSummaryData.grandSummary.fullScore, totalEarnedScore: overallSummaryData.grandSummary.earnedScore, percentage: overallSummaryData.grandSummary.percentage,
          commendation, suggestion,
          fullDataJSON: JSON.stringify(newRecord), rawAnswers: JSON.stringify(answers)
        };

        if (GOOGLE_SCRIPT_URL && GOOGLE_SCRIPT_URL !== "YOUR_WEB_APP_URL_HERE") {
          try {
            await fetch(GOOGLE_SCRIPT_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
          } catch (error) { console.error("Error saving to Google Sheet:", error); }
        } else {
           await new Promise(resolve => setTimeout(resolve, 600));
        }

        setHospitalRecords(prev => [...prev, newRecord]);
        setIsSubmitting(false); setHasSubmitted(true); setActiveTab("summary");
      };

      const PersonView = ({ pIndex }) => {
        const { sectionScores, totalSummary, bundleScores } = allPersonScores.scoresArray[pIndex];
        const isVisible = activeTab === pIndex.toString();
        if (!isVisible) return null;

        return (
          <div className="pt-4">
            {(numPeople > 1) && (
               <div className="bg-[#285c6c] text-white border-none py-3 px-5 rounded-2xl mb-6 font-bold text-xl pdf-no-break shadow-sm flex items-center justify-between print:bg-[#285c6c] print:text-white">
                  <span>ผลการประเมิน: คนที่/เหตุการณ์ที่ {pIndex + 1}</span>
               </div>
            )}

            {currentChecklist.map((section, index) => {
              const scoreStats = sectionScores.find(s => s.id === section.id);
              const colors = getSectionColor(section.id);
              return (
                <section key={section.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-6 print:border-gray-400 print:shadow-none">
                  <div className={`${colors.headerBg} px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 pdf-no-break print:bg-gray-200`}>
                    <h3 className={`text-lg md:text-xl font-bold ${colors.headerText} print:text-black`}>{section.title}</h3>
                    <div className={`flex bg-white rounded-xl shadow-sm border border-white/20 overflow-hidden text-sm print:border-gray-400 print:shadow-none`}>
                      <div className="px-4 py-2 bg-gray-50 border-r border-gray-200 text-center print:bg-gray-100 print:border-gray-300">
                        <span className="block text-xs font-bold text-gray-500 print:text-gray-600">คะแนนเต็ม</span>
                        <span className="font-black text-slate-800 text-lg print:text-black">{scoreStats.fullScore}</span>
                      </div>
                      <div className={`px-4 py-2 ${colors.bg} border-r border-white/50 text-center print:border-gray-300`}>
                        <span className={`block text-xs font-bold ${colors.text} print:text-gray-600`}>ได้</span>
                        <span className={`font-black ${colors.text} text-lg print:text-black`}>{scoreStats.earnedScore}</span>
                      </div>
                      <div className="px-4 py-2 bg-[#8ab278]/10 text-center print:bg-green-100">
                        <span className="block text-xs font-bold text-[#4d6b40] print:text-green-800">ร้อยละ</span>
                        <span className="font-black text-[#4d6b40] text-lg print:text-green-800">{fmtPct(scoreStats.percentage)}%</span>
                      </div>
                    </div>
                  </div>

                  <div className="divide-y divide-gray-100 print:divide-gray-200">
                    {section.items.map((item) => (
                      <div key={item.id} className="py-4 px-4 sm:px-6 hover:bg-slate-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pdf-no-break print:py-2 print:hover:bg-transparent">
                        <div className="w-full sm:flex-1 text-base min-w-0 break-words whitespace-normal flex items-start">
                          <span className={`font-bold ${colors.itemText} w-10 shrink-0 mt-0.5 print:text-black`}>{item.id}</span>
                          <div className="shrink-0 flex flex-wrap gap-1.5 mt-0 mr-3">
                             {getBundleKeysForItem(item.id, assessmentType).map((k, idx) => (
                                <span key={idx} className={`font-bold text-[11px] text-white w-7 h-7 flex items-center justify-center rounded-full shadow-sm ${getBundleBadgeColor(k, assessmentType)}`}>{k}</span>
                             ))}
                          </div>
                          <span className="text-slate-800 font-medium flex-1 mt-0.5 print:text-black leading-relaxed text-lg">{item.text}</span>
                        </div>
                        <div className="flex gap-2 sm:gap-2.5 w-full sm:w-auto pl-10 sm:pl-0 self-stretch sm:self-center shrink-0 print:hidden">
                          <button onClick={() => handleAnswer(pIndex, item.id, 'DONE')} className={`flex flex-col items-center justify-center flex-1 sm:flex-none sm:w-24 py-2 sm:py-2.5 rounded-xl border-2 text-xs sm:text-sm font-bold transition-all ${((answers[pIndex]||{})[item.id] === 'DONE') ? 'bg-green-600 border-green-600 text-white shadow-md' : 'bg-white border-gray-300 text-gray-500 hover:bg-green-50 hover:border-green-500/50 hover:text-green-600'}`}><CheckCircle2 className="w-6 h-6 mb-1" /> ปฏิบัติ</button>
                          <button onClick={() => handleAnswer(pIndex, item.id, 'NOT_DONE')} className={`flex flex-col items-center justify-center flex-1 sm:flex-none sm:w-24 py-2 sm:py-2.5 rounded-xl border-2 text-xs sm:text-sm font-bold transition-all ${((answers[pIndex]||{})[item.id] === 'NOT_DONE') ? 'bg-red-600 border-red-600 text-white shadow-md' : 'bg-white border-gray-300 text-gray-500 hover:bg-red-50 hover:border-red-500/50 hover:text-red-600'}`}><XCircle className="w-6 h-6 mb-1" /> ไม่ปฏิบัติ</button>
                          <button onClick={() => handleAnswer(pIndex, item.id, 'NA')} className={`flex flex-col items-center justify-center flex-1 sm:flex-none sm:w-24 py-2 sm:py-2.5 rounded-xl border-2 text-xs sm:text-sm font-bold transition-all ${((answers[pIndex]||{})[item.id] === 'NA') ? 'bg-gray-500 border-gray-500 text-white shadow-md' : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50 hover:border-gray-500/50 hover:text-gray-600'}`} title="Not Applicable (ไม่นำมาคิดคะแนน)"><MinusCircle className="w-6 h-6 mb-1" /> NA</button>
                        </div>
                        <div className="hidden print:block text-base font-bold text-black">
                           {((answers[pIndex]||{})[item.id] === 'DONE') ? '✔️ ปฏิบัติ' : ((answers[pIndex]||{})[item.id] === 'NOT_DONE') ? '❌ ไม่ปฏิบัติ' : ((answers[pIndex]||{})[item.id] === 'NA') ? '- NA' : '...'}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}

            {bundleScores && (
              <section className={`bg-white rounded-3xl shadow-sm border-2 p-6 mt-5 pdf-no-break print:shadow-none print:border-gray-400 ${assessmentType==='CAUTI' ? 'border-pink-200' : assessmentType==='VAP' ? 'border-indigo-200' : String(assessmentType||'').toUpperCase().includes('MDRO') ? 'border-cyan-200' : 'border-teal-200'}`}>
                <h2 className={`text-2xl font-black mb-6 flex items-center gap-3 border-b-2 pb-4 print:border-gray-300 ${assessmentType==='CAUTI' ? 'text-pink-900 border-pink-100' : assessmentType==='VAP' ? 'text-indigo-900 border-indigo-100' : String(assessmentType||'').toUpperCase().includes('MDRO') ? 'text-cyan-900 border-cyan-100' : 'text-teal-900 border-teal-100'}`}>
                  <Activity className="w-8 h-8" /> สรุป Bundle: คนที่/เหตุการณ์ที่ {pIndex + 1}
                </h2>
                <div className="flex flex-wrap justify-center gap-4">
                  {allPersonScores.keysToUse.map(key => (
                     <BundleCard key={key} bundleKey={key} data={bundleScores[key]} config={allPersonScores.mappingToUse[key]} />
                  ))}
                </div>
                <div className="mt-6 bg-slate-50 rounded-2xl p-6 border border-gray-200 flex justify-between items-center shadow-inner print:bg-white print:border-gray-300">
                  <div>
                    <span className="font-bold text-lg block text-slate-800 print:text-black">ภาพรวม Bundle รายบุคคล/เหตุการณ์ <span className="text-sm font-medium text-slate-500 ml-2 print:text-gray-500">(รวม {getActualBundleItemsCount(allPersonScores.mappingToUse, currentChecklist)} ข้อ)</span></span>
                    <span className="text-sm font-bold text-[#c2651b] mt-2 block">ส่วนที่เหลือ (ไม่ผ่าน/NA): {100 - (parseInt(bundleScores.OVERALL.percent) || 0)}%</span>
                  </div>
                  <span className="text-5xl font-black text-slate-800 print:text-black">{fmtPct(bundleScores.OVERALL.percent)}%</span>
                </div>
              </section>
            )}
            
            <div className="bg-[#32355c] text-white p-6 rounded-3xl shadow-xl mt-6 flex justify-between items-center pdf-no-break print:bg-gray-100 print:text-black print:border print:border-gray-400 print:shadow-none">
               <div>
                  <span className="block font-black text-2xl">ผลคะแนนรวม: คนที่/เหตุการณ์ที่ {pIndex + 1}</span>
                  <span className="text-base font-bold text-slate-300 print:text-gray-600 mt-1 block">ได้ {totalSummary.earnedScore} จาก {totalSummary.fullScore} คะแนน</span>
               </div>
               <span className="text-5xl font-black text-[#16bba6] print:text-black">{fmtPct(totalSummary.percentage)}%</span>
            </div>

            {!hasSubmitted && (
               <div className="mt-8 flex justify-end print:hidden">
                 {completedPeople[pIndex] ? (
                     <div className="bg-[#8ab278]/20 border-2 border-[#8ab278] text-[#4d6b40] px-8 py-4 rounded-2xl font-bold text-xl flex items-center gap-3 shadow-sm">
                         <CheckCircle2 className="w-8 h-8 text-[#4d6b40]" /> ✅ บันทึกข้อมูลคนที่/เหตุการณ์ที่ {pIndex + 1} เสร็จสิ้น
                     </div>
                 ) : (
                     <button onClick={() => handleCompletePerson(pIndex)} className="bg-[#238885] hover:bg-[#16bba6] text-white px-8 py-4 rounded-2xl font-bold text-xl shadow-lg transition-colors flex items-center gap-3 hover:shadow-xl">
                        <CheckCircle2 className="w-7 h-7" /> ยืนยันข้อมูลคนที่/เหตุการณ์ที่ {pIndex + 1}
                     </button>
                 )}
               </div>
            )}
          </div>
        );
      };

      const SummaryView = () => {
        const isVisible = activeTab === 'summary';
        const { aggSectionScores = [], grandSummary = {}, aggBundleScores = null } = overallSummaryData || {};

        if (!isVisible) return null;

        return (
          <div className="pt-8">
             <div className="bg-[#314566] text-white py-4 px-6 rounded-2xl mb-8 font-black text-3xl flex items-center gap-3 pdf-no-break shadow-lg print:bg-indigo-100 print:text-indigo-900 print:border-none print:shadow-none">
                <Users className="w-10 h-10 text-[#16bba6]"/> รายงานสรุปภาพรวมหน่วยงาน <span className="text-slate-300 font-bold text-xl ml-2 bg-slate-800/50 px-4 py-1 rounded-full">(จำนวน {numPeople} คน/เหตุการณ์)</span>
             </div>

             <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-10 pdf-no-break">
                <div className="bg-white p-6 rounded-3xl border-2 border-gray-200 shadow-sm text-center">
                   <span className="block text-slate-500 text-base mb-3 font-bold uppercase tracking-wide">จำนวนผู้รับการประเมิน</span>
                   <span className="text-5xl font-black text-[#32355c]">{numPeople} <span className="text-2xl font-bold text-slate-400">คน/เหตุการณ์</span></span>
                </div>
                <div className="bg-white p-6 rounded-3xl border-2 border-gray-200 shadow-sm text-center">
                   <span className="block text-slate-500 text-base mb-3 font-bold uppercase tracking-wide">คะแนนที่ได้รวม</span>
                   <span className="text-5xl font-black text-[#32355c]">{grandSummary.earnedScore}<span className="text-3xl text-gray-300 mx-2">/</span>{grandSummary.fullScore}</span>
                </div>
                <div className="bg-[#285c6c]/10 p-6 rounded-3xl border-2 border-[#285c6c]/30 shadow-sm text-center">
                   <span className="block text-[#285c6c] text-base mb-3 font-bold uppercase tracking-wide">ร้อยละรวมทั้งหน่วยงาน</span>
                   <span className="text-6xl font-black text-[#238885]">{fmtPct(grandSummary.percentage)}%</span>
                </div>
             </div>

             <h2 className="text-2xl font-black text-[#32355c] mt-12 mb-6 flex items-center gap-3 pdf-no-break">
                <FileText className="w-8 h-8 text-[#285c6c]" /> รายละเอียดผลการประเมินภาพรวมรายข้อ
             </h2>
             {aggSectionScores.map(section => (
                 <section key={section.id} className="bg-white rounded-3xl shadow-sm border-2 border-gray-200 overflow-hidden mb-6 print:border-gray-400">
                    <div className="bg-slate-50 px-6 py-5 border-b-2 border-gray-200 flex justify-between items-center pdf-no-break print:bg-gray-100">
                       <h3 className="font-black text-[#32355c] text-lg md:text-xl print:text-black">{section.title}</h3>
                       <div className="text-base font-bold text-white bg-[#285c6c] px-5 py-2 rounded-xl shadow-md print:text-indigo-900 print:bg-transparent print:border-none">
                          เฉลี่ย {fmtPct(section.percentage)}%
                       </div>
                    </div>
                    <div className="divide-y-2 divide-gray-100 print:divide-gray-200">
                       {section.items.map(item => {
                          const scoreColor = getScoreLevelColor(item.percent);
                          return (
                          <div key={item.id} className={`py-4 px-6 flex justify-between items-center pdf-no-break transition-colors print:border-gray-200 ${scoreColor.rowBg}`}>
                             <div className="flex-1 text-lg pr-6 min-w-0 break-words whitespace-normal flex items-start">
                                <span className="font-black text-[#32355c] w-12 shrink-0 mt-0.5">{item.id}</span>
                                <div className="shrink-0 flex flex-wrap gap-2 mt-0 mr-4">
                                   {getBundleKeysForItem(item.id, assessmentType).map((k, idx) => (
                                      <span key={idx} className={`font-black text-xs text-white w-8 h-8 flex items-center justify-center rounded-full shadow-md ${getBundleBadgeColor(k, assessmentType)}`}>{k}</span>
                                   ))}
                                </div>
                                <div className="flex-1 mt-0.5">
                                   <span className="text-slate-800 font-bold leading-relaxed">{item.text}</span>
                                   <div className="mt-2 text-sm text-slate-500 hidden sm:block font-bold">
                                      [ผู้รับประเมิน: {item.total} คน/เหตุการณ์ | ปฏิบัติ: {item.done} | ไม่ปฏิบัติ: {item.notDone} | NA: {item.na}]
                                   </div>
                                </div>
                             </div>
                             <div className="flex flex-col items-end w-32 md:w-40 shrink-0">
                                <span className={`font-black text-3xl ${scoreColor.text}`}>{fmtPct(item.percent)}%</span>
                                <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2 mb-2 shadow-inner print:hidden">
                                   <div className={`${scoreColor.bar} h-2.5 rounded-full`} style={{width: `${fmtPct(item.percent)}%`, WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact'}}></div>
                                </div>
                                <span className="text-xs font-bold text-slate-500 hidden md:block">({item.earned}/{item.total} ครั้งที่ผ่าน)</span>
                             </div>
                          </div>
                       )})}
                    </div>
                 </section>
             ))}

             {aggBundleScores && (
                 <section className="bg-white rounded-3xl shadow-lg border-2 border-[#16bba6]/30 p-8 mt-10 pdf-no-break print:bg-white print:border-gray-400 print:shadow-none">
                    <h2 className="text-2xl md:text-3xl font-black text-[#238885] mb-6 flex items-center gap-3 border-b-2 border-gray-100 pb-4">
                       <Activity className="w-9 h-9 text-[#16bba6]" /> ภาพรวมการปฏิบัติตาม Bundle ({assessmentType})
                    </h2>
                    <div className="flex flex-wrap justify-center gap-5">
                       {allPersonScores.keysToUse.map(key => (
                           <BundleCard key={key} bundleKey={key} data={aggBundleScores[key]} config={allPersonScores.mappingToUse[key]} />
                       ))}
                    </div>
                    <div className="mt-8 bg-slate-50 rounded-2xl p-6 border-2 border-gray-200 flex justify-between items-center shadow-inner print:bg-white print:border-gray-300">
                       <div>
                         <span className="block font-bold text-slate-900 text-base md:text-xl">คะแนน Bundle เฉลี่ยทั้งหน่วยงาน <span className="text-sm font-medium text-slate-500 ml-2">(รวม {getActualBundleItemsCount(allPersonScores.mappingToUse, currentChecklist)} ข้อ)</span></span>
                         <span className="block text-base font-bold text-[#c2651b] mt-2">ร้อยละของส่วนที่เหลือ: {100 - (parseInt(aggBundleScores.OVERALL?.percent) || 0)}%</span>
                       </div>
                       <span className="text-6xl font-black text-[#238885]">{fmtPct(aggBundleScores.OVERALL.percent)}%</span>
                    </div>
                 </section>
             )}

             <section className="bg-[#32355c] rounded-3xl shadow-2xl text-white p-8 mt-10 pdf-no-break print:bg-white print:text-black print:border-2 print:border-gray-400 print:shadow-none">
                 <div className="flex flex-col md:flex-row items-center justify-between gap-5 border-b-2 border-white/20 pb-6 print:border-gray-300">
                    <div className="flex items-center gap-4">
                       <Calculator className="w-10 h-10 text-[#16bba6] print:text-black" />
                       <div>
                          <h2 className="text-3xl font-black">ผลประเมินรวมทั้งหน่วยงาน</h2>
                          <p className="text-base font-medium text-slate-300 print:text-gray-500 mt-1">รวมจากผู้รับการประเมิน {numPeople} คน/เหตุการณ์</p>
                       </div>
                    </div>
                 </div>
                 
                 <div className="grid grid-cols-2 md:grid-cols-6 gap-5 w-full mt-6">
                    <div className="bg-white/10 rounded-2xl p-5 text-center border border-white/10 print:bg-gray-50 print:border-gray-300">
                       <span className="block text-slate-300 print:text-gray-500 text-sm font-bold mb-2 uppercase tracking-wide">คะแนนเต็มรวม</span>
                       <span className="text-4xl font-black text-white print:text-black">{grandSummary.fullScore}</span>
                    </div>
                    <div className="bg-white/10 rounded-2xl p-5 text-center border border-white/10 print:bg-gray-50 print:border-gray-300">
                       <span className="block text-slate-300 print:text-gray-500 text-sm font-bold mb-2 uppercase tracking-wide">คะแนนที่ได้</span>
                       <span className="text-4xl font-black text-[#16bba6] print:text-teal-700">{grandSummary.earnedScore}</span>
                    </div>
                    <div className="bg-[#238885] rounded-2xl p-5 text-center border-2 border-[#16bba6] shadow-lg col-span-2 md:col-span-1 print:bg-teal-100 print:border-teal-300">
                       <span className="block text-white print:text-teal-800 text-sm font-bold mb-2 uppercase tracking-wide">ร้อยละเฉลี่ย</span>
                       <span className="text-5xl font-black text-white print:text-teal-900">{fmtPct(grandSummary.percentage)}%</span>
                    </div>
                    
                    <div className="bg-white/10 rounded-2xl p-5 text-center border border-white/10 print:bg-gray-50 print:border-gray-300">
                       <span className="block text-[#8ab278] print:text-green-600 text-sm font-bold mb-2 uppercase tracking-wide">รวมปฏิบัติ</span>
                       <span className="text-3xl font-black text-[#8ab278] print:text-green-700">{grandSummary.done}</span>
                    </div>
                    <div className="bg-white/10 rounded-2xl p-5 text-center border border-white/10 print:bg-gray-50 print:border-gray-300">
                       <span className="block text-[#f1a164] print:text-red-500 text-sm font-bold mb-2 uppercase tracking-wide">รวมไม่ปฏิบัติ</span>
                       <span className="text-3xl font-black text-[#f1a164] print:text-red-600">{grandSummary.notDone}</span>
                    </div>
                    <div className="bg-white/10 rounded-2xl p-5 text-center border border-white/10 print:bg-gray-50 print:border-gray-300">
                       <span className="block text-slate-400 print:text-gray-500 text-sm font-bold mb-2 uppercase tracking-wide">รวม NA</span>
                       <span className="text-3xl font-black text-slate-400 print:text-slate-600">{grandSummary.na}</span>
                    </div>
                 </div>
             </section>
          </div>
        )
      };

      // แถบสลับเมนูย่อยในกลุ่ม "แอดมิน": ประวัติ / ตั้งค่า (แสดงหลังเข้าสู่ระบบ)
      const AdminTabs = () => (
         <div className="flex gap-2 mb-6 bg-slate-100 p-1.5 rounded-2xl w-max max-w-full overflow-x-auto print:hidden">
            <button onClick={() => setViewMode('history')} className={`px-6 py-2.5 rounded-xl font-bold text-base flex items-center gap-2 transition-all whitespace-nowrap ${viewMode === 'history' ? 'bg-[#285c6c] text-white shadow' : 'text-slate-600 hover:bg-slate-200'}`}><Clock className="w-5 h-5" /> ประวัติ</button>
            <button onClick={() => setViewMode('settings')} className={`px-6 py-2.5 rounded-xl font-bold text-base flex items-center gap-2 transition-all whitespace-nowrap ${viewMode === 'settings' ? 'bg-[#285c6c] text-white shadow' : 'text-slate-600 hover:bg-slate-200'}`}><Settings className="w-5 h-5" /> ตั้งค่า</button>
         </div>
      );

      const SettingsView = () => {
         const typeList = useMemo(() => {
            const s = new Set();
            if (dynamicChecklists) Object.keys(dynamicChecklists).forEach(t => s.add(t));
            hospitalRecords.forEach(r => { if (r.assessmentType && r.assessmentType !== '-') s.add(String(r.assessmentType).trim()); });
            return Array.from(s);
         }, [dynamicChecklists, hospitalRecords]);

         const [draftEnabled, setDraftEnabled] = useState(!!appSettings.riskAvgEnabled);
         const [draftByType, setDraftByType] = useState(() => JSON.parse(JSON.stringify(appSettings.riskUnitsByType || {})));
         const [selType, setSelType] = useState("");
         const [newDept, setNewDept] = useState("");
         useEffect(() => { setDraftEnabled(!!appSettings.riskAvgEnabled); setDraftByType(JSON.parse(JSON.stringify(appSettings.riskUnitsByType || {}))); }, [appSettings]);
         useEffect(() => { if (!selType && typeList.length) setSelType(typeList[0]); }, [typeList, selType]);

         const selected = draftByType[selType] || [];
         const deptsForType = useMemo(() => {
            const s = new Set();
            hospitalRecords.forEach(r => { if (r.assessmentType === selType && r.department && r.department !== '-') s.add(String(r.department).trim()); });
            (draftByType[selType] || []).forEach(d => s.add(d));
            return Array.from(s).sort((a, b) => a.localeCompare(b, 'th'));
         }, [hospitalRecords, selType, draftByType]);

         const setForType = (arr) => setDraftByType(prev => ({ ...prev, [selType]: arr }));
         const toggleDept = (d) => setForType(selected.includes(d) ? selected.filter(x => x !== d) : [...selected, d]);
         const normalize = (o) => { const r = {}; Object.keys(o || {}).forEach(k => { const a = (o[k] || []).slice().sort(); if (a.length) r[k] = a; }); return JSON.stringify(r); };
         const dirty = draftEnabled !== !!appSettings.riskAvgEnabled || normalize(draftByType) !== normalize(appSettings.riskUnitsByType);
         const doSave = () => { const cleaned = {}; Object.keys(draftByType).forEach(k => { if ((draftByType[k] || []).length) cleaned[k] = draftByType[k]; }); saveAppSettings({ riskAvgEnabled: draftEnabled, riskUnitsByType: cleaned }); };

         if (!isHistoryAuthenticated) {
            return (
               <div className="flex flex-col items-center justify-center py-24 px-6 text-center">
                  <Settings className="w-16 h-16 text-slate-300 mb-4" />
                  <h2 className="text-2xl font-black text-[#285c6c] mb-2">ตั้งค่าระบบ (สำหรับแอดมิน)</h2>
                  <p className="text-slate-500 font-medium mb-6">กรุณาเข้าสู่ระบบแอดมินที่หน้า "ประวัติ" ก่อน จึงจะตั้งค่าได้</p>
                  <button onClick={() => setViewMode('history')} className="bg-[#285c6c] text-white px-6 py-3 rounded-xl font-bold shadow-md hover:bg-[#1f4653] flex items-center gap-2"><Clock className="w-5 h-5" /> ไปหน้าประวัติเพื่อเข้าสู่ระบบ</button>
               </div>
            );
         }

         return (
            <div className="flex flex-col items-center w-full px-4">
               <div className="w-full max-w-4xl mt-8"><AdminTabs /></div>
               <div className="w-full max-w-4xl bg-white rounded-3xl shadow-sm border border-gray-200 mb-10 overflow-hidden">
                  <div className="bg-gradient-to-r from-[#32355c] to-[#285c6c] text-white px-6 md:px-8 py-8">
                     <div className="flex items-center gap-3"><Settings className="w-9 h-9 text-[#16bba6]" /><h1 className="text-2xl md:text-3xl font-black">ตั้งค่าระบบ (แอดมิน)</h1></div>
                     <p className="text-slate-200 mt-2 font-medium">กำหนด "หน่วยเสี่ยง" <b>แยกตามแต่ละแบบประเมิน</b> สำหรับคิดค่าเฉลี่ยคะแนนรวมระดับโรงพยาบาล</p>
                  </div>
                  <div className="p-5 md:p-8 space-y-8">
                     <div className="flex items-start justify-between gap-4 bg-slate-50 border-2 border-gray-200 rounded-2xl p-5">
                        <div>
                           <h3 className="font-black text-lg text-[#285c6c]">เฉลี่ยคะแนนรวมเฉพาะหน่วยเสี่ยง</h3>
                           <p className="text-sm text-slate-500 font-medium mt-1">เมื่อเปิด: แดชบอร์ดจะคิดค่าเฉลี่ย/คะแนนรวม <b>เฉพาะหน่วยที่เลือกเป็นหน่วยเสี่ยงของแบบประเมินนั้น ๆ</b> (หน่วยที่ไม่ได้เลือก = ไม่ต้องประเมิน ไม่ถูกนำมาเฉลี่ย) — แบบประเมินที่ยังไม่ได้ตั้งหน่วยเสี่ยง จะนับทุกหน่วยตามปกติ</p>
                        </div>
                        <button onClick={() => setDraftEnabled(v => !v)} className={`shrink-0 w-16 h-9 rounded-full transition-colors relative ${draftEnabled ? 'bg-[#16bba6]' : 'bg-gray-300'}`}>
                           <span className={`absolute top-1 left-1 w-7 h-7 bg-white rounded-full shadow transition-transform ${draftEnabled ? 'translate-x-7' : ''}`}></span>
                        </button>
                     </div>

                     {/* เลือกแบบประเมิน */}
                     <div>
                        <h3 className="font-black text-lg text-[#285c6c] mb-3">เลือกแบบประเมิน</h3>
                        {typeList.length === 0 ? (
                           <p className="text-slate-400 font-medium py-4 text-center">ยังไม่มีรายการแบบประเมิน (รอซิงค์ข้อมูล)</p>
                        ) : (
                           <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1">
                              {typeList.map(t => {
                                 const cnt = (draftByType[t] || []).length;
                                 return (
                                    <button key={t} onClick={() => setSelType(t)} className={`shrink-0 px-4 py-2.5 rounded-xl font-bold text-sm border-2 transition-all flex items-center gap-2 ${selType === t ? 'bg-[#285c6c] text-white border-[#285c6c] shadow-md' : 'bg-white text-slate-600 border-gray-200 hover:border-gray-300'}`}>
                                       {t}
                                       {cnt > 0 && <span className={`text-[11px] px-2 py-0.5 rounded-full ${selType === t ? 'bg-white/20' : 'bg-[#16bba6]/15 text-[#238885]'}`}>{cnt}</span>}
                                    </button>
                                 );
                              })}
                           </div>
                        )}
                     </div>

                     {/* หน่วยเสี่ยงของแบบประเมินที่เลือก */}
                     {selType && (
                        <div>
                           <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                              <h3 className="font-black text-lg text-[#285c6c]">หน่วยเสี่ยงของ "{selType}" <span className="text-sm font-bold text-slate-400">({selected.length} หน่วย)</span></h3>
                              <div className="flex gap-2">
                                 <button onClick={() => setForType(deptsForType.slice())} className="text-xs font-bold text-[#285c6c] bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg">เลือกทั้งหมด</button>
                                 <button onClick={() => setForType([])} className="text-xs font-bold text-slate-500 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg">ล้าง</button>
                              </div>
                           </div>
                           {deptsForType.length === 0 ? (
                              <p className="text-slate-400 font-medium py-6 text-center">ยังไม่มีหน่วยงานของแบบประเมินนี้ (จะปรากฏเมื่อมีข้อมูลการประเมิน) — เพิ่มเองด้านล่างได้</p>
                           ) : (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                 {deptsForType.map(d => (
                                    <label key={d} className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all font-bold ${selected.includes(d) ? 'bg-[#16bba6]/10 border-[#16bba6] text-[#285c6c]' : 'bg-white border-gray-200 text-slate-600 hover:border-gray-300'}`}>
                                       <input type="checkbox" checked={selected.includes(d)} onChange={() => toggleDept(d)} className="w-5 h-5 accent-[#16bba6] shrink-0" />
                                       <span className="truncate">{d}</span>
                                    </label>
                                 ))}
                              </div>
                           )}
                           <div className="flex gap-2 mt-4">
                              <input value={newDept} onChange={e => setNewDept(e.target.value)} placeholder={`เพิ่มหน่วยงานให้ "${selType}"...`} className="flex-1 min-w-0 p-3 border-2 border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-[#16bba6] font-bold text-slate-700" />
                              <button onClick={() => { const v = newDept.trim(); if (v && !selected.includes(v)) setForType([...selected, v]); setNewDept(""); }} className="bg-[#285c6c] text-white px-5 rounded-xl font-bold shrink-0">เพิ่ม</button>
                           </div>
                        </div>
                     )}

                     {/* สรุปการตั้งค่าแต่ละแบบประเมิน */}
                     {Object.keys(draftByType).some(k => (draftByType[k] || []).length) && (
                        <div className="bg-slate-50 border-2 border-gray-200 rounded-2xl p-4">
                           <h4 className="font-black text-sm text-slate-500 mb-2 uppercase tracking-wide">สรุปหน่วยเสี่ยงที่ตั้งไว้</h4>
                           <div className="flex flex-wrap gap-2">
                              {typeList.filter(t => (draftByType[t] || []).length).map(t => (
                                 <span key={t} className="text-xs font-bold bg-white border border-gray-200 text-slate-600 px-3 py-1.5 rounded-lg"><b className="text-[#285c6c]">{t}</b>: {(draftByType[t] || []).length} หน่วย</span>
                              ))}
                           </div>
                        </div>
                     )}

                     <div className="flex items-center justify-end gap-3 pt-4 border-t-2 border-gray-100 flex-wrap">
                        {dirty && <span className="text-sm font-bold text-amber-600">มีการเปลี่ยนแปลงที่ยังไม่บันทึก</span>}
                        <button disabled={!dirty || isSavingSettings} onClick={doSave} className={`px-7 py-3 rounded-xl font-black shadow-md flex items-center gap-2 ${(!dirty || isSavingSettings) ? 'bg-slate-300 text-white cursor-not-allowed' : 'bg-[#16bba6] text-white hover:bg-[#12a390]'}`}>
                           {isSavingSettings ? <><Loader2 className="w-5 h-5 animate-spin" /> กำลังบันทึก...</> : <><Save className="w-5 h-5" /> บันทึกการตั้งค่า</>}
                        </button>
                     </div>
                     <p className="text-xs text-slate-400 font-medium">* บันทึกลง Google Sheet (แท็บ "ตั้งค่า") เพื่อใช้ร่วมกันทุกเครื่อง — ต้อง deploy Code.gs ที่มี handler ตั้งค่าก่อน จึงจะซิงค์ข้ามเครื่องได้ (ระหว่างนี้ค่าถูกเก็บในเครื่องนี้ไว้ให้)</p>
                  </div>
               </div>
            </div>
         );
      };

      const HospitalSummaryView = () => {
         const [dashType, setDashType] = useState(""); // เริ่มต้นที่ 'ไม่เลือก' (โหมดภาพรวมทุกมาตรฐาน) เสมอ
         const [filterYear, setFilterYear] = useState("all");
         const [filterStartMonth, setFilterStartMonth] = useState("all");
         const [filterEndMonth, setFilterEndMonth] = useState("all");
         const [filterDeptType, setFilterDeptType] = useState("all");
         const [filterDept, setFilterDept] = useState("all");
         const [filterRole, setFilterRole] = useState("all"); 
         const [filterAssessor, setFilterAssessor] = useState("all");

         const filterOptions = useMemo(() => {
            const years = new Set();
            const depts = new Set();
            const roles = new Set(); 
            const assessors = new Set();
            hospitalRecords.forEach(r => {
                const d = new Date(r.id);
                if (!isNaN(d.getTime())) years.add(d.getFullYear().toString());
                if (r.department && r.department !== '-') depts.add(r.department);
                if (r.evaluateeRole) roles.add(r.evaluateeRole); 
                if (r.assessorName && r.assessorName !== '-') assessors.add(r.assessorName);
            });
            return { years: Array.from(years).sort().reverse(), depts: Array.from(depts).sort((a, b) => a.localeCompare(b, 'th')), roles: Array.from(roles).sort((a, b) => a.localeCompare(b, 'th')), assessors: Array.from(assessors).sort((a, b) => a.localeCompare(b, 'th')) };
         }, [hospitalRecords]);

         const { records, totalPeople, totalDepts, aggSections, aggBundles, grandSummary, mappingToUse, keysToUse, deptTypeAverages, deptAverages, checklist } = useMemo(() => {
            const currentRecords = hospitalRecords.filter(r => {
                if (r.assessmentType !== dashType) return false;
                if (!r.overallSummaryData || !r.overallSummaryData.aggSectionScores) return false;
                const d = new Date(r.id);
                if (isNaN(d.getTime())) return false;
                const rYear = d.getFullYear().toString();
                const rMonthInt = d.getMonth() + 1;
                if (filterYear !== "all" && rYear !== filterYear) return false;
                if (filterStartMonth !== "all" && filterEndMonth !== "all") {
                    const sM = parseInt(filterStartMonth);
                    const eM = parseInt(filterEndMonth);
                    if (rMonthInt < sM || rMonthInt > eM) return false;
                } else if (filterStartMonth !== "all") {
                    if (rMonthInt < parseInt(filterStartMonth)) return false;
                } else if (filterEndMonth !== "all") {
                    if (rMonthInt > parseInt(filterEndMonth)) return false;
                }
                if (filterDeptType !== "all" && r.deptType !== filterDeptType) return false;
                if (filterDept !== "all" && r.department !== filterDept) return false;
                if (filterRole !== "all" && r.evaluateeRole !== filterRole) return false; 
                if (filterAssessor !== "all" && r.assessorName !== filterAssessor) return false;
                if (appSettings.riskAvgEnabled) { const _ru = (appSettings.riskUnitsByType || {})[r.assessmentType]; if (_ru && _ru.length > 0 && !_ru.includes(r.department)) return false; }
                return true;
            });
            
            const { mapping, keys } = getBundleMappingForType(dashType);
            const checklist = dynamicChecklists ? (dynamicChecklists[dashType] || []) : [];

            if(currentRecords.length === 0) return { records: [], totalPeople: 0, totalDepts: 0, aggSections: [], aggBundles: null, grandSummary: null, mappingToUse: mapping, keysToUse: keys, deptTypeAverages: [], deptAverages: [], checklist };

            const totalPeople = currentRecords.reduce((sum, r) => sum + r.numPeople, 0);
            const totalDepts = new Set(currentRecords.map(r => r.department).filter(d => d !== '-')).size;
            
            const aggSections = checklist.map(section => {
                let secEarned = 0, secTotal = 0;
                const items = section.items.map(item => {
                    let iEarned = 0, iTotal = 0, iDone = 0, iNotDone = 0, iNa = 0;
                    currentRecords.forEach(r => {
                        const rSec = r.overallSummaryData.aggSectionScores.find(s => s.id === section.id);
                        if(rSec) {
                            const rItem = rSec.items.find(i => i.id === item.id);
                            if(rItem) { 
                                iEarned += rItem.earned || 0; 
                                iTotal += rItem.total || 0; 
                                iDone += rItem.done !== undefined ? rItem.done : (rItem.earned || 0); 
                                iNotDone += rItem.notDone !== undefined ? rItem.notDone : ((rItem.total || 0) - (rItem.earned || 0)); 
                                iNa += rItem.na || 0; 
                            }
                        }
                    });
                    secEarned += iEarned; secTotal += iTotal;
                    return { ...item, earned: iEarned, total: iTotal, done: iDone, notDone: iNotDone, na: iNa, percent: iTotal>0 ? ((iEarned/iTotal)*100).toFixed(2) : 0 };
                });
                return { ...section, earnedScore: secEarned, fullScore: secTotal, percentage: secTotal>0 ? ((secEarned/secTotal)*100).toFixed(2) : 0, items };
            });

            const aggBundles = {};
            keys.forEach(key => {
                let bEarned = 0, bTotal = 0;
                mapping[key].items.forEach(itemId => {
                    aggSections.forEach(sec => {
                        const item = sec.items.find(i => String(i.id) === String(itemId).trim());
                        if (item) {
                            bEarned += item.done;
                            bTotal += (item.done + item.notDone);
                        }
                    });
                });
                aggBundles[key] = { earned: bEarned, total: bTotal, percent: bTotal>0 ? ((bEarned/bTotal)*100).toFixed(2) : 0 };
            });

            const uniqueBundleItems = new Set();
            Object.values(mapping).forEach(c => c.items.forEach(i => uniqueBundleItems.add(String(i).trim())));
            let obEarned = 0, obTotal = 0;
            uniqueBundleItems.forEach(itemId => {
                aggSections.forEach(sec => {
                    const item = sec.items.find(i => String(i.id) === itemId);
                    if (item) {
                        obEarned += item.done;
                        obTotal += (item.done + item.notDone);
                    }
                });
            });
            aggBundles.OVERALL = { earned: obEarned, total: obTotal, percent: obTotal>0 ? ((obEarned/obTotal)*100).toFixed(2) : 0 };

            let gFull = 0, gEarned = 0, gDone = 0, gNotDone = 0, gNa = 0;
            aggSections.forEach(sec => {
                sec.items.forEach(item => {
                    gEarned += item.done;
                    gFull += (item.done + item.notDone);
                    gDone += item.done;
                    gNotDone += item.notDone;
                    gNa += item.na;
                });
            });
            const grandSummary = { fullScore: gFull, earnedScore: gEarned, percentage: gFull>0 ? ((gEarned/gFull)*100).toFixed(2) : 0, done: gDone, notDone: gNotDone, na: gNa };

            const deptTypeStats = {};
            const deptStats = {};
            
            currentRecords.forEach(r => {
                let rEarned = 0, rFull = 0;
                if (r.overallSummaryData && r.overallSummaryData.aggSectionScores) {
                    r.overallSummaryData.aggSectionScores.forEach(sec => {
                        sec.items.forEach(item => {
                            rEarned += (item.done || 0);
                            rFull += ((item.done || 0) + (item.notDone || 0));
                        });
                    });
                }
                if (rFull === 0 && parseFloat(r.overallSummaryData?.grandSummary?.percentage || 0) > 0) {
                    rFull = 100; rEarned = parseFloat(r.overallSummaryData.grandSummary.percentage);
                }

                const numP = parseInt(r.numPeople) || 0;
                const dType = r.deptType || 'ไม่ระบุ';
                if (!deptTypeStats[dType]) deptTypeStats[dType] = { count: 0, earned: 0, full: 0, peopleCount: 0 };
                deptTypeStats[dType].count++; deptTypeStats[dType].earned += rEarned; deptTypeStats[dType].full += rFull; deptTypeStats[dType].peopleCount += numP;
                
                const dept = r.department || 'ไม่ระบุ';
                const deptKey = `${dType}_${dept}`;
                if (!deptStats[deptKey]) deptStats[deptKey] = { department: dept, deptType: dType, count: 0, earned: 0, full: 0, peopleCount: 0 };
                deptStats[deptKey].count++; deptStats[deptKey].earned += rEarned; deptStats[deptKey].full += rFull; deptStats[deptKey].peopleCount += numP;
            });

            const deptTypeAverages = Object.keys(deptTypeStats).map(key => ({
                deptType: key, count: deptTypeStats[key].count, peopleCount: deptTypeStats[key].peopleCount,
                avg: deptTypeStats[key].full > 0 ? ((deptTypeStats[key].earned / deptTypeStats[key].full) * 100).toFixed(2) : 0
            })).sort((a, b) => a.deptType.localeCompare(b.deptType, 'th'));

            const deptAverages = Object.keys(deptStats).map(key => ({
                department: deptStats[key].department, deptType: deptStats[key].deptType, count: deptStats[key].count, peopleCount: deptStats[key].peopleCount,
                avg: deptStats[key].full > 0 ? ((deptStats[key].earned / deptStats[key].full) * 100).toFixed(2) : 0
            })).sort((a, b) => {
                if (a.deptType === b.deptType) return a.department.localeCompare(b.department, 'th');
                return a.deptType.localeCompare(b.deptType, 'th');
            });

            return { records: currentRecords, totalPeople, totalDepts, aggSections, aggBundles, grandSummary, mappingToUse: mapping, keysToUse: keys, deptTypeAverages, deptAverages, checklist };
         }, [hospitalRecords, dashType, filterYear, filterStartMonth, filterEndMonth, filterDeptType, filterDept, filterRole, filterAssessor, dynamicChecklists, appSettings]);

         // --- รายการความเห็นการนิเทศ (ข้อชื่นชม/ข้อเสนอแนะ) ตามตัวกรอง Dashboard ---
         const commentRecords = useMemo(() => {
            return hospitalRecords.filter(r => {
                if (dashType && r.assessmentType !== dashType) return false;
                const d = new Date(r.id);
                if (isNaN(d.getTime())) return false;
                const rYear = d.getFullYear().toString();
                const rMonthInt = d.getMonth() + 1;
                if (filterYear !== "all" && rYear !== filterYear) return false;
                if (filterStartMonth !== "all" && filterEndMonth !== "all") {
                    if (rMonthInt < parseInt(filterStartMonth) || rMonthInt > parseInt(filterEndMonth)) return false;
                } else if (filterStartMonth !== "all") { if (rMonthInt < parseInt(filterStartMonth)) return false; }
                else if (filterEndMonth !== "all") { if (rMonthInt > parseInt(filterEndMonth)) return false; }
                if (filterDeptType !== "all" && r.deptType !== filterDeptType) return false;
                if (filterDept !== "all" && r.department !== filterDept) return false;
                if (filterRole !== "all" && r.evaluateeRole !== filterRole) return false;
                if (filterAssessor !== "all" && r.assessorName !== filterAssessor) return false;
                return (r.commendation && String(r.commendation).trim()) || (r.suggestion && String(r.suggestion).trim());
            }).sort((a, b) => b.id - a.id);
         }, [hospitalRecords, dashType, filterYear, filterStartMonth, filterEndMonth, filterDeptType, filterDept, filterRole, filterAssessor]);

         // --- ผู้ลงนามของเอกสารนี้: เฉพาะผู้ประเมินจริงในบันทึกที่ตรงตัวกรอง และมีชื่อในชีต "ลงนาม" ---
         const docSigners = useMemo(() => {
            if (!signatures || signatures.length === 0) return [];
            const names = new Set();
            hospitalRecords.forEach(r => {
                if (dashType && r.assessmentType !== dashType) return;
                const d = new Date(r.id);
                if (isNaN(d.getTime())) return;
                const rYear = d.getFullYear().toString();
                const rMonthInt = d.getMonth() + 1;
                if (filterYear !== "all" && rYear !== filterYear) return;
                if (filterStartMonth !== "all" && filterEndMonth !== "all") { if (rMonthInt < parseInt(filterStartMonth) || rMonthInt > parseInt(filterEndMonth)) return; }
                else if (filterStartMonth !== "all") { if (rMonthInt < parseInt(filterStartMonth)) return; }
                else if (filterEndMonth !== "all") { if (rMonthInt > parseInt(filterEndMonth)) return; }
                if (filterDeptType !== "all" && r.deptType !== filterDeptType) return;
                if (filterDept !== "all" && r.department !== filterDept) return;
                if (filterRole !== "all" && r.evaluateeRole !== filterRole) return;
                if (filterAssessor !== "all" && r.assessorName !== filterAssessor) return;
                if (r.assessorName && r.assessorName !== '-') names.add(String(r.assessorName).trim());
            });
            return signatures.filter(s => names.has(String(s.name).trim()));
         }, [signatures, hospitalRecords, dashType, filterYear, filterStartMonth, filterEndMonth, filterDeptType, filterDept, filterRole, filterAssessor]);

         // --- ข้อมูลสรุปจำนวนคน/เหตุการณ์ แบบตารางไขว้ (Cross Tabulation สำหรับทุกมาตรฐาน) ---
         const crossTabStats = useMemo(() => {
            const filteredForAllStandards = hospitalRecords.filter(r => {
                const d = new Date(r.id);
                if (isNaN(d.getTime())) return false;
                const rYear = d.getFullYear().toString();
                const rMonthInt = d.getMonth() + 1;
                if (filterYear !== "all" && rYear !== filterYear) return false;
                if (filterStartMonth !== "all" && filterEndMonth !== "all") {
                    const sM = parseInt(filterStartMonth);
                    const eM = parseInt(filterEndMonth);
                    if (rMonthInt < sM || rMonthInt > eM) return false;
                } else if (filterStartMonth !== "all") {
                    if (rMonthInt < parseInt(filterStartMonth)) return false;
                } else if (filterEndMonth !== "all") {
                    if (rMonthInt > parseInt(filterEndMonth)) return false;
                }
                if (filterDeptType !== "all" && r.deptType !== filterDeptType) return false;
                if (filterDept !== "all" && r.department !== filterDept) return false;
                if (filterRole !== "all" && r.evaluateeRole !== filterRole) return false;
                if (filterAssessor !== "all" && r.assessorName !== filterAssessor) return false;
                if (appSettings.riskAvgEnabled) { const _ru = (appSettings.riskUnitsByType || {})[r.assessmentType]; if (_ru && _ru.length > 0 && !_ru.includes(r.department)) return false; }
                return true;
            });

            const standardsSet = new Set();
            if (dynamicChecklists) Object.keys(dynamicChecklists).forEach(k => standardsSet.add(k));
            filteredForAllStandards.forEach(r => standardsSet.add(r.assessmentType));
            
            const standards = Array.from(standardsSet).filter(s => s !== '-');
            const originalOrder = dynamicChecklists ? Object.keys(dynamicChecklists) : [];
            standards.sort((a, b) => {
                const idxA = originalOrder.indexOf(a);
                const idxB = originalOrder.indexOf(b);
                if (idxA !== -1 && idxB !== -1) return idxA - idxB;
                if (idxA !== -1) return -1;
                if (idxB !== -1) return 1;
                return a.localeCompare(b, 'th');
            });
            
            const deptStats = {};
            const totalByStandard = {};
            standards.forEach(s => totalByStandard[s] = 0);
            let grandTotal = 0;

            filteredForAllStandards.forEach(r => {
                const dept = r.department || 'ไม่ระบุ';
                if (dept === '-') return;
                if (!deptStats[dept]) {
                    deptStats[dept] = { department: dept, total: 0 };
                    standards.forEach(s => deptStats[dept][s] = 0);
                }
                if (deptStats[dept][r.assessmentType] === undefined) {
                     deptStats[dept][r.assessmentType] = 0;
                }
                
                const count = parseInt(r.numPeople) || 0;
                deptStats[dept][r.assessmentType] += count;
                deptStats[dept].total += count;
                if(totalByStandard[r.assessmentType] !== undefined) {
                    totalByStandard[r.assessmentType] += count;
                }
                grandTotal += count;
            });

            const deptList = Object.values(deptStats).sort((a, b) => a.department.localeCompare(b.department, 'th'));

            // คะแนนเฉลี่ยแยกตามแบบประเมิน (ภาพรวมทั้งโรงพยาบาล) + ค่าเฉลี่ยรวม
            const typeAgg = {};
            let allE = 0, allF = 0, allPeople = 0, allRecords = 0;
            filteredForAllStandards.forEach(r => {
                const t = r.assessmentType; if (!t || t === '-') return;
                const secs = r.overallSummaryData && r.overallSummaryData.aggSectionScores;
                let e = 0, f = 0;
                if (secs && secs.length) secs.forEach(sec => (sec.items || []).forEach(it => { e += (it.done || 0); f += ((it.done || 0) + (it.notDone || 0)); }));
                else { const gs = (r.overallSummaryData && r.overallSummaryData.grandSummary) || {}; e = parseFloat(gs.earnedScore) || 0; f = parseFloat(gs.fullScore) || 0; }
                if (!typeAgg[t]) typeAgg[t] = { type: t, e: 0, f: 0, count: 0, people: 0 };
                typeAgg[t].e += e; typeAgg[t].f += f; typeAgg[t].count += 1; typeAgg[t].people += (parseInt(r.numPeople) || 0);
                allE += e; allF += f; allPeople += (parseInt(r.numPeople) || 0); allRecords += 1;
            });
            const typeAverages = Object.values(typeAgg).map(x => ({ label: x.type, value: x.f > 0 ? ((x.e / x.f) * 100).toFixed(2) : 0, count: x.count, people: x.people }));
            typeAverages.sort((a, b) => { const ia = originalOrder.indexOf(a.label), ib = originalOrder.indexOf(b.label); if (ia !== -1 && ib !== -1) return ia - ib; if (ia !== -1) return -1; if (ib !== -1) return 1; return a.label.localeCompare(b.label, 'th'); });
            const overall = { percent: allF > 0 ? ((allE / allF) * 100).toFixed(2) : 0, people: allPeople, records: allRecords, types: typeAverages.length, depts: deptList.length };

            return { standards, deptList, totalByStandard, grandTotal, typeAverages, overall };
         }, [hospitalRecords, filterYear, filterStartMonth, filterEndMonth, filterDeptType, filterDept, filterRole, filterAssessor, dynamicChecklists, appSettings]);

         // --- ข้อมูลสรุปแยกเฉพาะมาตรฐาน 16-17 (แสดงแยกตามหน่วยงานและตำแหน่ง) ---
         const roleCrossTabStats = useMemo(() => {
            const originalOrder = dynamicChecklists ? Object.keys(dynamicChecklists) : [];
            const targetStandards = [];
            // สมมติฐานว่ามาตรฐาน 16 และ 17 คือลำดับที่ 15 และ 16 ในรายการ
            if (originalOrder.length >= 16) targetStandards.push(originalOrder[15]);
            if (originalOrder.length >= 17) targetStandards.push(originalOrder[16]);

            const filteredForRoles = hospitalRecords.filter(r => {
                if (!targetStandards.includes(r.assessmentType)) return false;
                const d = new Date(r.id);
                if (isNaN(d.getTime())) return false;
                const rYear = d.getFullYear().toString();
                const rMonthInt = d.getMonth() + 1;
                if (filterYear !== "all" && rYear !== filterYear) return false;
                if (filterStartMonth !== "all" && filterEndMonth !== "all") {
                    const sM = parseInt(filterStartMonth);
                    const eM = parseInt(filterEndMonth);
                    if (rMonthInt < sM || rMonthInt > eM) return false;
                } else if (filterStartMonth !== "all" && rMonthInt < parseInt(filterStartMonth)) return false;
                else if (filterEndMonth !== "all" && rMonthInt > parseInt(filterEndMonth)) return false;

                if (filterDeptType !== "all" && r.deptType !== filterDeptType) return false;
                if (filterDept !== "all" && r.department !== filterDept) return false;
                if (filterRole !== "all" && r.evaluateeRole !== filterRole) return false;
                if (filterAssessor !== "all" && r.assessorName !== filterAssessor) return false;
                if (appSettings.riskAvgEnabled) { const _ru = (appSettings.riskUnitsByType || {})[r.assessmentType]; if (_ru && _ru.length > 0 && !_ru.includes(r.department)) return false; }
                return true;
            });

            const deptRoleMap = {};
            const totalByStandard = {};
            targetStandards.forEach(s => totalByStandard[s] = 0);
            let grandTotal = 0;

            filteredForRoles.forEach(r => {
                const dept = r.department || 'ไม่ระบุ';
                const role = r.evaluateeRole || 'ไม่ระบุตำแหน่ง';
                if (dept === '-') return;

                const key = `${dept}_${role}`;
                if (!deptRoleMap[key]) {
                    deptRoleMap[key] = { department: dept, role: role, total: 0 };
                    targetStandards.forEach(s => deptRoleMap[key][s] = 0);
                }

                const count = parseInt(r.numPeople) || 0;
                deptRoleMap[key][r.assessmentType] += count;
                deptRoleMap[key].total += count;
                
                if(totalByStandard[r.assessmentType] !== undefined) {
                    totalByStandard[r.assessmentType] += count;
                }
                grandTotal += count;
            });

            // จัดเรียงตามหน่วยงาน แล้วตามด้วยตำแหน่ง
            const deptRoleList = Object.values(deptRoleMap).sort((a, b) => {
                const deptCmp = a.department.localeCompare(b.department, 'th');
                if (deptCmp !== 0) return deptCmp;
                return a.role.localeCompare(b.role, 'th');
            });

            return { standards: targetStandards, deptRoleList, totalByStandard, grandTotal };
         }, [hospitalRecords, filterYear, filterStartMonth, filterEndMonth, filterDeptType, filterDept, filterRole, filterAssessor, dynamicChecklists, appSettings]);

         // --- ฟังก์ชันดึงค่าเกณฑ์ประเมิน (สามารถแก้ไขจำนวนเจ้าหน้าที่ได้ที่นี่) ---
         const getCriteriaTarget = (stdIndex) => {
            if (stdIndex >= 1 && stdIndex <= 6) return 5;
            if (stdIndex >= 7 && stdIndex <= 15) return 1;
            if (stdIndex >= 16 && stdIndex <= 17) {
                const STAFF_COUNT = 20; // ⚠️ แจ้งเปลี่ยนจำนวนเจ้าหน้าที่จริงได้ที่ตัวแปรนี้ (ปัจจุบันตั้งค่าเริ่มต้นไว้ที่ 20 คน)
                return Math.ceil(STAFF_COUNT * 0.5); 
            }
            return 0;
         };

         // --- ฟังก์ชันเตรียมข้อมูลชุดเดียวกับ Excel สำหรับหน้า Hospital ---
         const getHospitalExcelData = (isForPDF = false) => {
            const hasOverviewData = (crossTabStats && crossTabStats.deptList.length > 0) || (roleCrossTabStats && roleCrossTabStats.deptRoleList.length > 0);
            if (dashType) { if(!records || records.length === 0) return []; }
            else if (!hasOverviewData) return [];
            const wsData = [];
            wsData.push(["สรุปผลการประเมินตามมาตรฐานการควบคุมและป้องกันการติดเชื้อในโรงพยาบาล", "โรงพยาบาลศรีสังวรสุโขทัย"]);
            wsData.push([]);
            wsData.push(["วันที่/เวลาที่ออกรายงาน", new Date().toLocaleString('th-TH')]);
            wsData.push(["ประเภทแบบประเมิน", dashType || "ภาพรวมทุกมาตรฐาน"]);
            if (dashType) {
            wsData.push(["จำนวนหน่วยงานที่ประเมิน", `${totalDepts} หน่วยงาน`]);
            wsData.push(["จำนวนผู้รับการประเมินรวม", `${totalPeople} คน/เหตุการณ์`]);
            wsData.push([]);
            wsData.push(["สรุปหน่วยงานที่เข้าร่วมการประเมิน"]);
            const deptSummaryMap = {};
            records.forEach(r => {
                const d = r.department || 'ไม่ระบุ';
                if (!deptSummaryMap[d]) deptSummaryMap[d] = { department: d, count: 0, people: 0 };
                deptSummaryMap[d].count += 1;
                deptSummaryMap[d].people += (parseInt(r.numPeople) || 0);
            });
            const deptSummaryRows = Object.values(deptSummaryMap).sort((a, b) => a.department.localeCompare(b.department, 'th'));
            wsData.push(["ลำดับ", "หน่วยงาน", "จำนวนการประเมิน (ครั้ง)", "ผู้รับประเมิน (คน/เหตุการณ์)"]);
            deptSummaryRows.forEach((row, i) => wsData.push([i + 1, row.department, row.count, row.people]));
            wsData.push([`รวมทั้งหมด (${deptSummaryRows.length} หน่วยงาน)`, "", deptSummaryRows.reduce((s, x) => s + x.count, 0), deptSummaryRows.reduce((s, x) => s + x.people, 0)]);
            wsData.push([]);
            wsData.push(["สรุปคะแนนรวมระดับโรงพยาบาล", ""]);
            wsData.push(["คะแนนเต็มรวม", grandSummary?.fullScore || 0]);
            wsData.push(["คะแนนที่ได้รวม", grandSummary?.earnedScore || 0]);
            wsData.push(["คิดเป็นร้อยละเฉลี่ย", `${fmtPct(grandSummary?.percentage || 0)}%`]);
            wsData.push(["จำนวนข้อที่ปฏิบัติ (Done)", grandSummary?.done || 0]);
            wsData.push(["จำนวนข้อที่ไม่ปฏิบัติ (Not Done)", grandSummary?.notDone || 0]);
            wsData.push(["จำนวนข้อที่ NA", grandSummary?.na || 0]);
            wsData.push([]);
            if (aggBundles && Object.keys(aggBundles).length > 0) {
                wsData.push([`สรุป Bundle รวมระดับโรงพยาบาล (${dashType})`, "ร้อยละ", "จำนวนครั้งที่ผ่าน"]);
                wsData.push(["ภาพรวม Bundle ทั้งหมด", `${fmtPct(aggBundles?.OVERALL?.percent || 0)}%`, `${aggBundles?.OVERALL?.earned || 0}/${aggBundles?.OVERALL?.total || 0}`]);
                keysToUse.forEach(key => {
                    const config = mappingToUse[key];
                    const data = aggBundles[key];
                    wsData.push([`หมวด ${key} (${config.th})`, `${fmtPct(data?.percent || 0)}%`, `${data?.earned || 0}/${data?.total || 0}`]);
                });
                wsData.push([]);
            }
            
            wsData.push(["สรุปผลการประเมินหัวข้อใหญ่ (รายหมวด)", "คะแนนเต็ม", "คะแนนที่ได้", "ร้อยละเฉลี่ย"]);
            aggSections.forEach(sec => {
                wsData.push([sec.title, sec.fullScore, sec.earnedScore, `${fmtPct(sec.percentage)}%`]);
            });
            wsData.push([]);

            wsData.push(["รหัสข้อ", "หัวข้อการประเมิน", "รวมปฏิบัติ", "รวมไม่ปฏิบัติ", "รวม NA", "ร้อยละ (โรงพยาบาล)"]);
            aggSections.forEach(section => {
              wsData.push([section.title, "", "", "", "", ""]);
              section.items.forEach(item => { wsData.push([item.id, item.text, item.done, item.notDone, item.na, `${fmtPct(item.percent)}%`]); });
            });
            if (deptAverages && deptAverages.length > 0) {
                wsData.push([]);
                wsData.push(["สรุปคะแนนเฉลี่ยรายหน่วยงาน", ""]);
                wsData.push(["ประเภท", "หน่วยงาน", "จำนวนที่ประเมิน", "ร้อยละเฉลี่ย"]);
                deptAverages.forEach(stat => {
                    wsData.push([stat.deptType, stat.department, `${stat.count} ครั้ง (${stat.peopleCount} คน)`, `${fmtPct(stat.avg)}%`]);
                });
            }
            }

            if (!dashType && crossTabStats && crossTabStats.deptList.length > 0) {
                wsData.push([]);
                wsData.push(["สรุปจำนวนผู้รับการประเมิน (คน/เหตุการณ์) แยกตามหน่วยงานและมาตรฐาน (ทุกประเภท)"]);
                
                // สร้างกล่องสัญลักษณ์แบบรวบตึงให้อยู่ในแถวเดียวเพื่อให้ตาราง Excel/PDF จัดรูปแบบง่าย
                const legendStrings = crossTabStats.standards.map((std, i) => `${i+1}. ${std}`);
                wsData.push([`สัญลักษณ์มาตรฐาน: ${legendStrings.join(', ')}`]);
                wsData.push(["เกณฑ์การประเมิน: มาตรฐาน 1-6 (≥ 5 ครั้ง), มาตรฐาน 7-15 (≥ 1 ครั้ง), มาตรฐาน 16-17 (≥ 50% ของจำนวนเจ้าหน้าที่)"]);

                const crossHeader = ["หน่วยงาน"];
                crossTabStats.standards.forEach((std, i) => crossHeader.push(`${i+1}`));
                crossHeader.push("รวม");
                wsData.push(crossHeader);

                crossTabStats.deptList.forEach(stat => {
                    const row = [stat.department];
                    crossTabStats.standards.forEach((std, i) => {
                        const target = getCriteriaTarget(i + 1);
                        const val = stat[std] || 0;
                        const isPass = val >= target;
                        
                        let cellVal = val > 0 ? val : (target > 0 && val === 0 ? 0 : "-");
                        // หากเป็นการสร้าง PDF และไม่ผ่านเกณฑ์ จะส่งซิกแนลให้ฟังก์ชันแปลง HTML รับรู้เพื่อใส่สีแดง
                        if (isForPDF && !isPass) {
                            cellVal = "!!FAIL!!" + cellVal;
                        }
                        row.push(cellVal);
                    });
                    row.push(stat.total);
                    wsData.push(row);
                });

                const totalRow = ["รวมทุกหน่วยงาน"];
                crossTabStats.standards.forEach(std => totalRow.push(crossTabStats.totalByStandard[std] > 0 ? crossTabStats.totalByStandard[std] : "-"));
                totalRow.push(crossTabStats.grandTotal);
                wsData.push(totalRow);
            }

            if (!dashType && roleCrossTabStats && roleCrossTabStats.deptRoleList.length > 0) {
                wsData.push([]);
                wsData.push(["สรุปจำนวนผู้รับการประเมิน (คน/เหตุการณ์) แยกตามหน่วยงาน, ตำแหน่ง และมาตรฐาน (เฉพาะมาตรฐาน 16-17)"]);
                
                const legendStringsRoles = roleCrossTabStats.standards.map((std, i) => `${i+16}. ${std}`);
                wsData.push([`สัญลักษณ์มาตรฐาน: ${legendStringsRoles.join(', ')}`]);
                wsData.push(["เกณฑ์การประเมิน: มาตรฐาน 16-17 (≥ 50% ของจำนวนเจ้าหน้าที่)"]);

                const roleHeader = ["หน่วยงาน", "ตำแหน่ง"];
                roleCrossTabStats.standards.forEach((std, i) => roleHeader.push(`${i+16}`));
                roleHeader.push("รวม");
                wsData.push(roleHeader);

                roleCrossTabStats.deptRoleList.forEach(stat => {
                    const row = [stat.department, stat.role];
                    roleCrossTabStats.standards.forEach((std, i) => {
                        const target = getCriteriaTarget(i + 16);
                        const val = stat[std] || 0;
                        const isPass = val >= target;
                        
                        let cellVal = val > 0 ? val : (target > 0 && val === 0 ? 0 : "-");
                        // หากเป็นการสร้าง PDF และไม่ผ่านเกณฑ์ จะส่งซิกแนลให้ฟังก์ชันแปลง HTML รับรู้เพื่อใส่สีแดง
                        if (isForPDF && !isPass) {
                            cellVal = "!!FAIL!!" + cellVal;
                        }
                        row.push(cellVal);
                    });
                    row.push(stat.total);
                    wsData.push(row);
                });

                const totalRowRoles = ["รวม", "ทุกตำแหน่ง"];
                roleCrossTabStats.standards.forEach(std => totalRowRoles.push(roleCrossTabStats.totalByStandard[std] > 0 ? roleCrossTabStats.totalByStandard[std] : "-"));
                totalRowRoles.push(roleCrossTabStats.grandTotal);
                wsData.push(totalRowRoles);
            }

            if (commentRecords && commentRecords.length > 0) {
                wsData.push([]);
                wsData.push(["สรุปความเห็นการนิเทศ (ข้อชื่นชม / ข้อเสนอแนะ)"]);
                const NAR = isForPDF ? '!!NARRATIVE!!' : '';
                commentRecords.forEach((r, i) => {
                    const dateStr = r.timestampStr || new Date(r.id).toLocaleString('th-TH');
                    wsData.push([`${i + 1}) หน่วยงาน: ${r.department || '-'}   ·   แบบประเมิน: ${r.assessmentType || '-'}   ·   ผู้ประเมิน: ${r.assessorName || '-'}   ·   วันที่: ${dateStr}`]);
                    if (r.commendation && String(r.commendation).trim()) wsData.push([NAR + '💚 ข้อชื่นชม: ' + r.commendation]);
                    if (r.suggestion && String(r.suggestion).trim()) wsData.push([NAR + '📝 ข้อเสนอแนะ: ' + r.suggestion]);
                    wsData.push([""]);
                });
            }

            return wsData;
         };

         const handleExportHospitalExcel = () => {
            const wsData = getHospitalExcelData(false);
            if (wsData.length === 0) return;
            const wb = XLSX.utils.book_new();
            const ws = XLSX.utils.aoa_to_sheet(wsData);
            XLSX.utils.book_append_sheet(wb, ws, "ผลประเมินระดับโรงพยาบาล");
            XLSX.writeFile(wb, `ผลประเมินรวมโรงพยาบาล_${dashType || 'ภาพรวมทุกมาตรฐาน'}_${new Date().getTime()}.xlsx`);
         };

         // หมายเหตุหน่วยเสี่ยง (ตัวหาร) สำหรับติดท้ายเอกสาร เมื่อเปิดโหมดเฉลี่ยเฉพาะหน่วยเสี่ยง
         const riskNoteHtml = () => {
            if (!appSettings.riskAvgEnabled) return '';
            const byType = appSettings.riskUnitsByType || {};
            const lines = [];
            if (dashType) { const u = byType[dashType] || []; if (u.length) lines.push(`<b>${dashType}</b>: ${u.join(', ')}`); }
            else { Object.keys(byType).forEach(t => { if ((byType[t] || []).length) lines.push(`<b>${t}</b>: ${byType[t].join(', ')}`); }); }
            if (!lines.length) return '';
            return `<div style="margin-top:18px;padding:14px 18px;border:2px dashed #e9c460;border-radius:14px;background:#fffbea;font-family:'Sarabun',sans-serif;font-size:11pt;color:#6b5600;line-height:1.6;"><b>หมายเหตุ:</b> ค่าเฉลี่ย/คะแนนรวมในรายงานนี้คิด<u>เฉพาะหน่วยเสี่ยง (ตัวหาร)</u> ดังนี้<br>${lines.join('<br>')}</div>`;
         };

         const handleGenerateHospitalPDF = () => {
            const wsData = getHospitalExcelData(true);
            if (wsData.length === 0) return;
            const html = buildHTMLFromData(wsData, "<span style='font-size: 16pt; line-height: 1.3;'>สรุปผลการประเมินตามมาตรฐาน<br>การควบคุมและป้องกันการติดเชื้อในโรงพยาบาล</span>", "โรงพยาบาลศรีสังวรสุโขทัย", riskNoteHtml() + buildSignatureHtml(docSigners));
            setPdfPreviewState({ 
                isOpen: true, 
                htmlContent: html, 
                filename: `ผลประเมินรวมโรงพยาบาล_${dashType || 'ภาพรวมทุกมาตรฐาน'}_${new Date().getTime()}.pdf`
            });
         };

         if (isFetchingBackup && hospitalRecords.length === 0) {
            return (
               <div className="text-center py-24 bg-white rounded-3xl shadow-sm border border-gray-200 w-full max-w-7xl mx-auto mt-8 flex flex-col items-center justify-center px-4">
                  <Loader2 className="w-14 h-14 animate-spin text-[#238885] mb-5" />
                  <h2 className="text-3xl font-bold text-slate-800 mb-3">กำลังดึงข้อมูลจาก Cloud...</h2>
                  <p className="text-slate-500 text-lg font-medium">กรุณารอสักครู่ ระบบกำลังประมวลผลข้อมูล</p>
               </div>
            );
         }

         return (
            <div className="flex flex-col items-center w-full">
               <div className="w-full max-w-7xl mx-auto mt-8 px-4 flex flex-col lg:flex-row gap-5 items-start">
                  {/* ซ้าย: เลือกแบบประเมิน */}
                  <aside className="w-full lg:w-64 shrink-0 print:hidden">
                     <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-4 lg:sticky lg:top-24">
                        <h3 className="font-black text-[#285c6c] text-base mb-3 flex items-center gap-2 px-1"><LayoutDashboard className="w-5 h-5 text-[#16bba6]" /> เลือกแบบประเมิน</h3>
                        <div className="flex flex-col gap-1.5 max-h-[60vh] overflow-y-auto pr-1">
                           <button onClick={() => setDashType("")} className={`text-left px-3 py-2.5 rounded-xl font-bold text-sm transition-all ${dashType === '' ? 'bg-[#285c6c] text-white shadow' : 'text-slate-600 hover:bg-slate-100'}`}>📊 ภาพรวมทุกมาตรฐาน</button>
                           {dynamicChecklists && Object.keys(dynamicChecklists).map((k, index) => (
                              <button key={k} onClick={() => setDashType(k)} className={`text-left px-3 py-2.5 rounded-xl font-bold text-sm transition-all ${dashType === k ? 'bg-[#285c6c] text-white shadow' : 'text-slate-600 hover:bg-slate-100'}`}>{index < 6 ? '👩‍⚕️' : '🏥'} {index + 1}. {k}</button>
                           ))}
                        </div>
                     </div>
                  </aside>
                  {/* ขวา: ตัวกรอง + ผลการประเมิน */}
                  <div className="flex-1 min-w-0 w-full">
               <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-200 mb-4 print:hidden w-full">
                  <div className="flex items-center gap-3 mb-5 text-slate-800 font-bold text-lg border-b pb-4">
                      <FilterIcon className="w-6 h-6 text-[#16bba6]" /> ตัวกรองข้อมูล Dashboard
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-5">
                      <div><label className="block text-[11px] font-bold text-slate-500 mb-2 uppercase tracking-wide">ปี (พ.ศ.)</label><select className="w-full p-3 border-2 border-gray-200 rounded-xl text-base font-bold text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-white transition-colors shadow-sm" value={filterYear} onChange={(e) => setFilterYear(e.target.value)}><option value="all">ทุกปี</option>{filterOptions.years.map(y => <option key={y} value={y}>{parseInt(y) + 543}</option>)}</select></div>
                      <div><label className="block text-[11px] font-bold text-slate-500 mb-2 uppercase tracking-wide">ตั้งแต่เดือน</label><select className="w-full p-3 border-2 border-gray-200 rounded-xl text-base font-bold text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-white transition-colors shadow-sm" value={filterStartMonth} onChange={(e) => setFilterStartMonth(e.target.value)}><option value="all">ทุกเดือน</option><option value="1">มกราคม</option><option value="2">กุมภาพันธ์</option><option value="3">มีนาคม</option><option value="4">เมษายน</option><option value="5">พฤษภาคม</option><option value="6">มิถุนายน</option><option value="7">กรกฎาคม</option><option value="8">สิงหาคม</option><option value="9">กันยายน</option><option value="10">ตุลาคม</option><option value="11">พฤศจิกายน</option><option value="12">ธันวาคม</option></select></div>
                      <div><label className="block text-[11px] font-bold text-slate-500 mb-2 uppercase tracking-wide">ถึงเดือน</label><select className="w-full p-3 border-2 border-gray-200 rounded-xl text-base font-bold text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-white transition-colors shadow-sm" value={filterEndMonth} onChange={(e) => setFilterEndMonth(e.target.value)}><option value="all">ทุกเดือน</option><option value="1">มกราคม</option><option value="2">กุมภาพันธ์</option><option value="3">มีนาคม</option><option value="4">เมษายน</option><option value="5">พฤษภาคม</option><option value="6">มิถุนายน</option><option value="7">กรกฎาคม</option><option value="8">สิงหาคม</option><option value="9">กันยายน</option><option value="10">ตุลาคม</option><option value="11">พฤศจิกายน</option><option value="12">ธันวาคม</option></select></div>
                      <div><label className="block text-[11px] font-bold text-slate-500 mb-2 uppercase tracking-wide">ประเภทหน่วยงาน</label><select className="w-full p-3 border-2 border-gray-200 rounded-xl text-base font-bold text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-white transition-colors shadow-sm" value={filterDeptType} onChange={(e) => setFilterDeptType(e.target.value)}><option value="all">ทั้งหมด</option><option value="IPD">IPD</option><option value="OPD">OPD</option><option value="กลุ่มงานให้บริการผู้ป่วย">กลุ่มงานให้บริการฯ</option></select></div>
                      <div><label className="block text-[11px] font-bold text-slate-500 mb-2 uppercase tracking-wide">หน่วยงาน</label><select className="w-full p-3 border-2 border-gray-200 rounded-xl text-base font-bold text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-white transition-colors shadow-sm" value={filterDept} onChange={(e) => setFilterDept(e.target.value)}><option value="all">ทุกหน่วยงาน</option>{filterOptions.depts.map(d => <option key={d} value={d}>{d}</option>)}</select></div>
                      <div><label className="block text-[11px] font-bold text-slate-500 mb-2 uppercase tracking-wide">ตำแหน่ง</label><select className="w-full p-3 border-2 border-gray-200 rounded-xl text-base font-bold text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-white transition-colors shadow-sm" value={filterRole} onChange={(e) => setFilterRole(e.target.value)}><option value="all">ทุกตำแหน่ง</option>{filterOptions.roles && filterOptions.roles.map(role => <option key={role} value={role}>{role}</option>)}</select></div>
                      <div><label className="block text-[11px] font-bold text-slate-500 mb-2 uppercase tracking-wide">ผู้ประเมิน</label><select className="w-full p-3 border-2 border-gray-200 rounded-xl text-base font-bold text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-white transition-colors shadow-sm" value={filterAssessor} onChange={(e) => setFilterAssessor(e.target.value)}><option value="all">ทุกคน</option>{filterOptions.assessors && filterOptions.assessors.map(a => <option key={a} value={a}>{a}</option>)}</select></div>
                  </div>
                  <div className="mt-6 flex justify-between items-center border-t border-gray-100 pt-4">
                      <span className="text-sm font-bold text-[#285c6c] bg-[#285c6c]/10 px-4 py-2 rounded-lg border border-[#285c6c]/20">พบข้อมูล {records.length} รายการ</span>
                      <button onClick={() => { setFilterYear("all"); setFilterStartMonth("all"); setFilterEndMonth("all"); setFilterDeptType("all"); setFilterDept("all"); setFilterRole("all"); setFilterAssessor("all"); }} className="text-sm font-bold text-[#f1a164] hover:text-white hover:bg-[#f1a164] px-5 py-2 rounded-lg transition-colors border-2 border-[#f1a164]/50">ล้างตัวกรอง</button>
                  </div>
               </div>

               {!dashType && (
                  <div className="w-full max-w-7xl mx-auto mt-6 bg-gradient-to-r from-[#285c6c]/5 to-[#16bba6]/10 border-2 border-[#16bba6]/40 rounded-3xl px-6 py-7 flex flex-col md:flex-row md:items-center gap-5 shadow-sm print:hidden">
                     <div className="bg-[#16bba6]/15 text-[#238885] p-4 rounded-2xl shrink-0 self-start"><LayoutDashboard className="w-10 h-10" /></div>
                     <div className="flex-1">
                        <h3 className="text-xl md:text-2xl font-black text-[#285c6c] mb-1">โปรดเลือกแบบประเมินเพื่อดูผลการประเมิน</h3>
                        <p className="text-slate-500 font-medium">ด้านล่างนี้เป็น <b className="text-[#285c6c]">สรุปภาพรวมคะแนนทุกแบบประเมินทั้งโรงพยาบาล</b> — เลือกแบบประเมินจากรายการ <b className="text-[#285c6c]">ด้านซ้าย</b> เพื่อเจาะดูคะแนนรวม ค่าเฉลี่ย และสรุป Bundle ของแบบประเมินนั้น ๆ</p>
                     </div>
                  </div>
               )}

               {(!dashType ? (crossTabStats.deptList.length === 0 && roleCrossTabStats.deptRoleList.length === 0) : records.length === 0) ? (
                  <div className="text-center py-24 bg-white rounded-3xl shadow-sm border border-gray-200 w-full max-w-7xl mx-auto mt-6 px-4">
                     <h2 className="text-3xl font-black text-slate-800 mb-4">{dashType ? `ไม่พบข้อมูลการประเมิน ${dashType}` : 'ยังไม่มีข้อมูลการประเมินในระบบ'}</h2>
                     <p className="text-slate-500 mb-8 font-medium text-lg">{dashType ? 'ปรับเปลี่ยนตัวกรอง หรือสร้างการประเมินใหม่เพื่อให้ระบบแสดงผล' : 'เมื่อมีการบันทึกผลประเมิน ระบบจะแสดงสรุปจำนวนผู้รับการประเมินที่นี่'}</p>
                     <button onClick={() => setViewMode('department')} className="bg-[#238885] text-white px-8 py-4 rounded-2xl font-bold shadow-lg hover:bg-[#16bba6] text-lg transition-colors">ไปหน้าประเมิน</button>
                  </div>
               ) : (
                  <div id="hospital-report-content" className="w-full max-w-7xl bg-white pb-10 relative rounded-3xl shadow-sm border border-gray-200 mt-2">
                    <header className="bg-[#32355c] text-white rounded-t-3xl shadow-md print:bg-transparent print:text-black print:border-none print:shadow-none relative">
                       <div className="px-8 py-10">
                          <div className="flex items-center gap-4 mb-3"><Activity className="w-10 h-10 text-[#16bba6] print:hidden" /><h1 className="text-3xl md:text-4xl font-black">แบบประเมินและกำกับติดตามมาตรฐาน IC</h1></div>
                          <p className="text-slate-300 print:text-gray-600 text-lg font-medium">รายงานสรุปภาพรวมระดับโรงพยาบาล | โรงพยาบาลศรีสังวรสุโขทัย</p>
                          <p className="text-[#8ab278] text-sm mt-3 print:text-gray-500 flex items-center gap-1.5 font-bold"><Clock className="w-5 h-5" /> ข้อมูลอัปเดต ณ วันที่ {new Date().toLocaleString('th-TH')} น.</p>
                       </div>
                    </header>
                    <main className="px-6 py-8">
                       <div className="bg-slate-100 border-2 border-gray-200 text-[#32355c] py-5 px-6 rounded-2xl mb-8 font-black text-2xl flex flex-col md:flex-row md:items-center justify-between pdf-no-break shadow-sm print:bg-gray-100 gap-5">
                          <div className="flex items-center gap-3"><Building2 className="w-8 h-8 text-[#285c6c]"/> ภาพรวมระดับโรงพยาบาล</div>
                          <div className="text-2xl md:text-3xl bg-[#e9c460] text-[#32355c] px-8 py-2.5 rounded-xl shadow-md print:bg-white print:text-black inline-block w-max uppercase tracking-wider border-2 border-[#b48c20]/30 print:border-gray-400">{dashType ? `แบบประเมิน ${dashType}` : 'สรุปภาพรวมจำนวนผู้รับการประเมิน (ทุกมาตรฐาน)'}</div>
                       </div>
                       {appSettings.riskAvgEnabled && (
                          <div className="bg-amber-50 border-2 border-amber-300 text-amber-900 rounded-2xl px-5 py-3 mb-6 font-bold text-base flex items-center gap-3 pdf-no-break print:bg-amber-50">
                             <Settings className="w-6 h-6 shrink-0 text-amber-600" />
                             <span>{dashType
                                ? (((appSettings.riskUnitsByType || {})[dashType] || []).length > 0
                                   ? <>กำลังคิดค่าเฉลี่ย/คะแนนรวม <u>เฉพาะหน่วยเสี่ยง {((appSettings.riskUnitsByType || {})[dashType] || []).length} หน่วย</u> ของแบบประเมิน {dashType} (หน่วยอื่นไม่ถูกนำมาเฉลี่ย)</>
                                   : <>แบบประเมิน {dashType} <u>ยังไม่ได้กำหนดหน่วยเสี่ยง</u> จึงนับทุกหน่วยตามปกติ (ตั้งได้ที่เมนู "ตั้งค่า")</>)
                                : <>คิดค่าเฉลี่ย/คะแนนรวม <u>เฉพาะหน่วยเสี่ยงที่กำหนดไว้ในแต่ละแบบประเมิน</u> ตามการตั้งค่าแอดมิน</>}</span>
                          </div>
                       )}
                       {!dashType && crossTabStats.overall && crossTabStats.overall.records > 0 && (<>
                       <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 pdf-no-break">
                          <div className="bg-[#285c6c]/10 p-6 rounded-3xl border-2 border-[#285c6c]/20 shadow-sm text-center print:bg-teal-50 print:border-teal-300"><span className="block text-[#285c6c] text-sm mb-2 font-bold uppercase tracking-wide">ร้อยละเฉลี่ยทั้งโรงพยาบาล</span><span className="text-5xl font-black text-[#238885]">{fmtPct(crossTabStats.overall.percent)}%</span></div>
                          <div className="bg-white p-6 rounded-3xl border-2 border-gray-200 shadow-sm text-center print:border-gray-300"><span className="block text-slate-500 text-sm mb-2 font-bold uppercase tracking-wide">แบบประเมินที่ประเมิน</span><span className="text-5xl font-black text-[#314566]">{crossTabStats.overall.types}</span></div>
                          <div className="bg-white p-6 rounded-3xl border-2 border-gray-200 shadow-sm text-center print:border-gray-300"><span className="block text-slate-500 text-sm mb-2 font-bold uppercase tracking-wide">จำนวนหน่วยงาน</span><span className="text-5xl font-black text-[#314566]">{crossTabStats.overall.depts}</span></div>
                          <div className="bg-white p-6 rounded-3xl border-2 border-gray-200 shadow-sm text-center print:border-gray-300"><span className="block text-slate-500 text-sm mb-2 font-bold uppercase tracking-wide">ผู้รับประเมินรวม</span><span className="text-4xl font-black text-[#314566]">{crossTabStats.overall.people} <span className="text-lg text-slate-400">คน/เหตุการณ์</span></span></div>
                       </div>
                       <div className="bg-white rounded-3xl shadow-sm border-2 border-gray-200 overflow-hidden mb-10 pdf-no-break print:border-gray-400">
                          <div className="bg-slate-100 px-6 md:px-8 py-5 border-b-2 border-gray-200 font-black text-[#32355c] text-lg md:text-xl flex items-center gap-3 print:bg-gray-100 print:text-black"><Activity className="w-7 h-7 text-[#16bba6] print:hidden"/> คะแนนเฉลี่ยการปฏิบัติ แยกตามแบบประเมิน (ทั้งโรงพยาบาล)</div>
                          <div className="p-5 md:p-6"><VBarChart data={crossTabStats.typeAverages} /><ChartLegend /></div>
                       </div>
                       </>)}
                       {dashType && (<>
                       <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10 pdf-no-break">
                          <div className="bg-white p-6 rounded-3xl border-2 border-gray-200 shadow-sm text-center print:border-gray-300"><span className="block text-slate-500 text-sm mb-2 font-bold uppercase tracking-wide">จำนวนหน่วยงาน</span><span className="text-5xl font-black text-[#314566]">{totalDepts}</span></div>
                          <div className="bg-white p-6 rounded-3xl border-2 border-gray-200 shadow-sm text-center print:border-gray-300"><span className="block text-slate-500 text-sm mb-2 font-bold uppercase tracking-wide">ผู้รับประเมิน</span><span className="text-5xl font-black text-[#314566]">{totalPeople} <span className="text-xl text-slate-400">คน/เหตุการณ์</span></span></div>
                          <div className="bg-white p-6 rounded-3xl border-2 border-gray-200 shadow-sm text-center print:border-gray-300"><span className="block text-slate-500 text-sm mb-2 font-bold uppercase tracking-wide">คะแนนที่ได้รวม</span><span className="text-4xl font-black text-[#314566]">{grandSummary?.earnedScore || 0}<span className="text-2xl text-gray-300 mx-2">/</span>{grandSummary?.fullScore || 0}</span></div>
                          <div className="bg-[#285c6c]/10 p-6 rounded-3xl border-2 border-[#285c6c]/20 shadow-sm text-center print:bg-teal-50 print:border-teal-300"><span className="block text-[#285c6c] text-sm mb-2 font-bold uppercase tracking-wide">ร้อยละรวมทั้งโรงพยาบาล</span><span className="text-6xl font-black text-[#238885]">{fmtPct(grandSummary?.percentage || 0)}%</span></div>
                       </div>
                       <div className="bg-slate-50 p-6 rounded-3xl shadow-sm border-2 border-gray-200 mb-10 pdf-no-break print:bg-white print:border-gray-300">
                          <span className="font-bold text-slate-800 block mb-4 text-xl">หน่วยงานที่เข้าร่วมการประเมิน ({records.length}):</span>
                          {(() => {
                             const deptMap = {};
                             records.forEach(r => {
                                const d = r.department || 'ไม่ระบุ';
                                if (!deptMap[d]) deptMap[d] = { department: d, count: 0, people: 0 };
                                deptMap[d].count += 1;
                                deptMap[d].people += (parseInt(r.numPeople) || 0);
                             });
                             const deptRows = Object.values(deptMap).sort((a, b) => a.department.localeCompare(b.department, 'th'));
                             const totalCount = deptRows.reduce((s, x) => s + x.count, 0);
                             const totalPeople = deptRows.reduce((s, x) => s + x.people, 0);
                             return (
                                <div className="overflow-x-auto rounded-2xl border-2 border-gray-200 print:border-gray-300">
                                   <table className="w-full text-left border-collapse min-w-[480px]">
                                      <thead>
                                         <tr className="text-slate-600 text-base bg-gray-50 border-b-2 border-gray-200 print:bg-white print:text-black">
                                            <th className="py-4 px-4 font-bold text-center w-16 border-r border-gray-200">ลำดับ</th>
                                            <th className="py-4 px-6 font-bold border-r border-gray-200">หน่วยงาน</th>
                                            <th className="py-4 px-4 font-bold text-center border-r border-gray-200">จำนวนการประเมิน (ครั้ง)</th>
                                            <th className="py-4 px-4 font-bold text-center">ผู้รับประเมิน (คน/เหตุการณ์)</th>
                                         </tr>
                                      </thead>
                                      <tbody>
                                         {deptRows.map((row, i) => (
                                            <tr key={row.department} className="border-b border-gray-100 last:border-0 hover:bg-white print:border-gray-200">
                                               <td className="py-3 px-4 text-center font-bold text-slate-500 border-r border-gray-100">{i + 1}</td>
                                               <td className="py-3 px-6 font-bold text-slate-800 border-r border-gray-100">{row.department}</td>
                                               <td className="py-3 px-4 text-center font-black text-[#285c6c] border-r border-gray-100">{row.count}</td>
                                               <td className="py-3 px-4 text-center font-bold text-[#238885]">{row.people}</td>
                                            </tr>
                                         ))}
                                         <tr className="border-t-2 border-gray-300 bg-slate-100 print:bg-gray-100">
                                            <td colSpan="2" className="py-4 px-6 font-black text-[#32355c] text-right border-r border-gray-200">รวมทั้งหมด ({deptRows.length} หน่วยงาน)</td>
                                            <td className="py-4 px-4 text-center font-black text-[#285c6c] text-lg border-r border-gray-200">{totalCount}</td>
                                            <td className="py-4 px-4 text-center font-black text-[#238885] text-lg">{totalPeople}</td>
                                         </tr>
                                      </tbody>
                                   </table>
                                </div>
                             );
                          })()}
                       </div>
                       <section className="bg-white rounded-3xl shadow-lg border-2 border-[#16bba6]/30 p-8 mt-8 pdf-no-break print:shadow-none print:border-gray-400">
                          <h2 className="text-2xl md:text-3xl font-black text-[#238885] mb-6 flex items-center gap-3 border-b-2 border-gray-100 pb-4"><Activity className="w-9 h-9 text-[#16bba6]" /> ภาพรวมการปฏิบัติตาม Bundle ระดับโรงพยาบาล</h2>
                          <div className="flex flex-wrap justify-center gap-5">
                             {keysToUse.map(key => (<BundleCard key={key} bundleKey={key} data={aggBundles[key]} config={mappingToUse[key]} />))}
                          </div>
                          <div className="mt-8 bg-slate-50 rounded-2xl p-6 border-2 border-gray-200 flex justify-between items-center shadow-inner print:bg-white print:border-gray-300 print:shadow-none">
                             <div><span className="block font-bold text-slate-900 text-base md:text-xl">คะแนน Bundle เฉลี่ยทั้งโรงพยาบาล <span className="text-sm font-medium text-slate-500 ml-2">(รวม {getActualBundleItemsCount(mappingToUse, checklist)} ข้อ)</span></span><span className="block text-sm font-bold text-[#c2651b] mt-1.5">ร้อยละของส่วนที่เหลือ: {100 - (parseInt(aggBundles?.OVERALL?.percent) || 0)}%</span></div>
                             <span className="text-6xl font-black text-[#238885]">{fmtPct(aggBundles?.OVERALL?.percent || 0)}%</span>
                          </div>
                       </section>

                       {(aggSections?.length > 0) && (
                          <React.Fragment>
                             <h2 className="text-2xl font-black text-[#32355c] mt-12 mb-6 flex items-center gap-3 pdf-no-break"><PieChart className="w-8 h-8 text-[#285c6c]" /> สรุปผลการประเมินหัวข้อใหญ่ (รายหมวด)</h2>
                             <div className="bg-white rounded-3xl shadow-sm border-2 border-gray-200 overflow-hidden mb-8 pdf-no-break print:border-gray-400">
                                 <div className="bg-[#314566] px-6 py-5 border-b border-gray-200 font-bold text-white text-xl flex items-center gap-3 print:bg-gray-100 print:text-black"><FileText className="w-7 h-7 text-[#16bba6] print:hidden"/> คะแนนเฉลี่ยแยกตามหมวดการประเมิน</div>
                                 <div className="p-0 overflow-x-auto">
                                     <table className="w-full text-left border-collapse min-w-[600px]">
                                         <thead><tr className="text-slate-600 text-base border-b-2 border-gray-200 bg-gray-50 print:bg-white print:text-black print:border-b-gray-300"><th className="py-4 px-6 font-bold">หมวดการประเมิน</th><th className="py-4 px-6 font-bold text-center">คะแนนเต็ม</th><th className="py-4 px-6 font-bold text-center">คะแนนที่ได้</th><th className="py-4 px-6 font-bold w-[30%]">ร้อยละเฉลี่ย</th></tr></thead>
                                         <tbody>
                                             {aggSections.map(sec => {
                                                 const scoreColor = getScoreLevelColor(sec.percentage);
                                                 return (
                                                 <tr key={sec.id} className={`border-b border-gray-100 last:border-0 print:border-gray-200 ${scoreColor.rowBg}`}>
                                                     <td className="py-5 px-6 font-black text-slate-800 text-lg">{sec.title}</td><td className="py-5 px-6 text-center font-bold text-slate-600 text-lg">{sec.fullScore}</td><td className="py-5 px-6 text-center font-bold text-[#238885] text-lg">{sec.earnedScore}</td>
                                                     <td className="py-5 px-6"><div className="flex items-center gap-4"><div className="w-full bg-gray-200 rounded-full h-3.5 max-w-[200px] shadow-inner print:hidden"><div className={`h-3.5 rounded-full ${scoreColor.bar}`} style={{width: `${fmtPct(sec.percentage)}%`, WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact'}}></div></div><span className={`font-black text-xl min-w-[60px] text-right ${scoreColor.text}`}>{fmtPct(sec.percentage)}%</span></div></td>
                                                 </tr>
                                             )})}
                                         </tbody>
                                     </table>
                                 </div>
                             </div>
                          </React.Fragment>
                       )}

                       <h2 className="text-2xl font-black text-[#32355c] mt-12 mb-6 flex items-center gap-3 pdf-no-break"><FileText className="w-8 h-8 text-[#285c6c]" /> รายละเอียดผลการประเมินภาพรวมรายข้อ</h2>
                       {aggSections.map(section => (
                           <section key={section.id} className="bg-white rounded-3xl shadow-sm border-2 border-gray-200 overflow-hidden mb-6 print:border-gray-400">
                              <div className="bg-slate-50 px-6 py-5 border-b-2 border-gray-200 flex justify-between items-center pdf-no-break print:bg-gray-100"><h3 className="font-black text-[#32355c] text-lg md:text-xl print:text-black">{section.title}</h3><div className="text-base font-bold text-white bg-[#285c6c] px-5 py-2 rounded-xl shadow-md print:text-indigo-900 print:bg-transparent print:border-none">เฉลี่ย {fmtPct(section.percentage)}%</div></div>
                              <div className="divide-y-2 divide-gray-100 print:divide-gray-200">
                                 {section.items.map(item => {
                                    const scoreColor = getScoreLevelColor(item.percent);
                                    return (
                                    <div key={item.id} className={`py-4 px-6 flex justify-between items-center pdf-no-break transition-colors print:border-gray-200 ${scoreColor.rowBg}`}>
                                       <div className="flex-1 text-lg pr-6 min-w-0 break-words whitespace-normal flex items-start">
                                          <span className="font-black text-[#32355c] w-12 shrink-0 mt-0.5">{item.id}</span>
                                          <div className="shrink-0 flex flex-wrap gap-2 mt-0 mr-4">{getBundleKeysForItem(item.id, dashType).map((k, idx) => (<span key={idx} className={`font-black text-xs text-white w-8 h-8 flex items-center justify-center rounded-full shadow-md ${getBundleBadgeColor(k, dashType)}`}>{k}</span>))}</div>
                                          <div className="flex-1 mt-0.5"><span className="text-slate-800 font-bold leading-relaxed">{item.text}</span><div className="mt-2 text-sm text-slate-500 hidden sm:block font-bold">[ผู้รับประเมิน: {item.total} คน/เหตุการณ์ | ปฏิบัติ: {item.done} | ไม่ปฏิบัติ: {item.notDone} | NA: {item.na}]</div></div>
                                       </div>
                                       <div className="flex flex-col items-end w-32 md:w-40 shrink-0">
                                          <span className={`font-black text-3xl ${scoreColor.text}`}>{fmtPct(item.percent)}%</span>
                                          <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2 mb-2 shadow-inner print:hidden"><div className={`${scoreColor.bar} h-2.5 rounded-full`} style={{width: `${fmtPct(item.percent)}%`, WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact'}}></div></div>
                                          <span className="text-xs font-bold text-slate-500 hidden md:block">({item.earned}/{item.total} ครั้งที่ผ่าน)</span>
                                       </div>
                                    </div>
                                 )})}
                              </div>
                           </section>
                       ))}
                       {(deptTypeAverages?.length > 0 || deptAverages?.length > 0) && (<h2 className="text-2xl font-black text-[#32355c] mt-12 mb-6 flex items-center gap-3 pdf-no-break"><PieChart className="w-8 h-8 text-[#285c6c]" /> สรุปคะแนนเฉลี่ยเพิ่มเติม</h2>)}
                       {deptTypeAverages?.length > 0 && (
                          <div className="bg-white rounded-3xl shadow-sm border-2 border-gray-200 overflow-hidden mb-8 pdf-no-break print:border-gray-400">
                              <div className="bg-[#314566] px-6 py-5 border-b border-gray-200 font-bold text-white text-xl flex items-center gap-3 print:bg-gray-100 print:text-black"><Building2 className="w-7 h-7 text-[#16bba6] print:hidden"/> คะแนนเฉลี่ยแยกตามประเภทหน่วยงาน</div>
                              <div className="p-0 overflow-x-auto">
                                  <table className="w-full text-left border-collapse min-w-[600px]">
                                      <thead><tr className="text-slate-600 text-base border-b-2 border-gray-200 bg-gray-50 print:bg-white print:text-black print:border-b-gray-300"><th className="py-4 px-6 font-bold">ประเภทหน่วยงาน</th><th className="py-4 px-6 font-bold text-center">ประเมิน (ครั้ง)</th><th className="py-4 px-6 font-bold text-center">ผู้รับประเมิน (คน/เหตุการณ์)</th><th className="py-4 px-6 font-bold w-[45%]">ค่าเฉลี่ย และ แผนภูมิ (ร้อยละ)</th></tr></thead>
                                      <tbody>
                                          {deptTypeAverages.map(stat => {
                                              const scoreColor = getScoreLevelColor(stat.avg);
                                              return (
                                              <tr key={stat.deptType} className={`border-b-2 border-gray-50 last:border-0 print:border-gray-200 ${scoreColor.rowBg}`}>
                                                  <td className="py-5 px-6 font-black text-slate-800 text-xl">{stat.deptType}</td><td className="py-5 px-6 text-center font-bold text-slate-600 text-lg">{stat.count}</td><td className="py-5 px-6 text-center font-bold text-[#238885] text-lg">{stat.peopleCount}</td>
                                                  <td className="py-5 px-6"><div className="flex items-center gap-4"><div className="w-full bg-gray-200 rounded-full h-3.5 max-w-[250px] shadow-inner print:hidden"><div className={`h-3.5 rounded-full ${scoreColor.bar}`} style={{width: `${fmtPct(stat.avg)}%`, WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact'}}></div></div><span className={`font-black text-2xl min-w-[80px] text-right ${scoreColor.text}`}>{fmtPct(stat.avg)}%</span></div></td>
                                              </tr>
                                          )})}
                                      </tbody>
                                  </table>
                              </div>
                          </div>
                       )}
                       </>)}

                       {!dashType && crossTabStats && crossTabStats.deptList.length > 0 && (
                          <div className="bg-white rounded-3xl shadow-sm border-2 border-gray-200 overflow-hidden mb-8 pdf-no-break print:border-gray-400 mt-12">
                              <div className="bg-[#314566] px-6 py-5 border-b border-gray-200 font-bold text-white text-xl flex items-center gap-3 print:bg-gray-100 print:text-black">
                                  <Users className="w-7 h-7 text-[#16bba6] print:hidden"/> สรุปจำนวนผู้รับการประเมิน (คน/เหตุการณ์) แยกตามหน่วยงานและมาตรฐาน
                              </div>
                              <div className="p-5 bg-slate-50 border-b border-gray-200 text-sm font-medium text-slate-600 print:bg-white print:text-black leading-relaxed">
                                  <strong className="text-slate-800 text-base mb-2 block">สัญลักษณ์มาตรฐาน:</strong>
                                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                                      {crossTabStats.standards.map((std, i) => (
                                          <div key={std} className="flex items-start gap-2">
                                             <span className="font-black text-white bg-[#238885] px-2 py-0.5 rounded text-xs min-w-[24px] text-center">{i+1}</span>
                                             <span className="font-bold text-sm">{std}</span>
                                          </div>
                                      ))}
                                  </div>
                                  <div className="mt-4 pt-4 border-t border-gray-200">
                                      <strong className="text-slate-800 text-base mb-2 block">เกณฑ์การประเมิน (ไฮไลท์สีแดงเมื่อไม่ผ่านเกณฑ์):</strong>
                                      <ul className="list-disc pl-5 text-sm space-y-1">
                                          <li><span className="font-bold">มาตรฐาน 1-6 :</span> ไม่น้อยกว่า 5 ครั้ง</li>
                                          <li><span className="font-bold">มาตรฐาน 7-15 :</span> ไม่น้อยกว่า 1 ครั้ง</li>
                                          <li><span className="font-bold">มาตรฐาน 16-17 :</span> ไม่น้อยกว่าร้อยละ 50 ของจำนวนเจ้าหน้าที่ <span className="text-rose-500 font-bold text-xs ml-1">(※ ปัจจุบันตั้งตัวเลขเจ้าหน้าที่จำลองไว้ที่ 20 คน สามารถแจ้งแก้ไขได้ภายหลัง)</span></li>
                                      </ul>
                                  </div>
                              </div>
                              <div className="p-0 overflow-x-auto">
                                  <table className="w-full text-left border-collapse min-w-[1000px]">
                                      <thead>
                                          <tr className="text-slate-600 text-base border-b-2 border-gray-200 bg-gray-50 print:bg-white print:text-black print:border-b-gray-300">
                                              <th className="py-4 px-6 font-bold w-[250px] border-r border-gray-200">หน่วยงาน</th>
                                              {crossTabStats.standards.map((std, i) => (
                                                  <th key={std} className="py-4 px-2 font-bold text-center border-r border-gray-200" title={std}>{i+1}</th>
                                              ))}
                                              <th className="py-4 px-4 font-bold text-center bg-[#285c6c]/10 text-[#285c6c]">รวม</th>
                                          </tr>
                                      </thead>
                                      <tbody>
                                          {crossTabStats.deptList.map(stat => (
                                              <tr key={stat.department} className={`border-b border-gray-100 last:border-0 print:border-gray-200 hover:bg-slate-50`}>
                                                  <td className="py-4 px-6 font-bold text-slate-800 border-r border-gray-100">{stat.department}</td>
                                                  {crossTabStats.standards.map((std, i) => {
                                                      const target = getCriteriaTarget(i + 1);
                                                      const val = stat[std] || 0;
                                                      const isPass = val >= target;
                                                      
                                                      return (
                                                          <td key={std} className="py-4 px-2 text-center text-slate-600 border-r border-gray-100">
                                                              {val > 0 ? (
                                                                  <span className={`font-bold px-2 py-1 rounded-md ${isPass ? 'text-[#238885] bg-[#16bba6]/10' : 'text-red-600 bg-red-100'}`}>
                                                                      {val}
                                                                  </span>
                                                              ) : (
                                                                  <span className={`font-bold px-2 py-1 rounded-md ${isPass ? 'text-gray-300' : 'text-red-500 bg-red-50'}`}>
                                                                      {val === 0 && target > 0 ? '0' : '-'}
                                                                  </span>
                                                              )}
                                                          </td>
                                                      );
                                                  })}
                                                  <td className="py-4 px-4 text-center font-black text-[#285c6c] bg-[#285c6c]/5">{stat.total}</td>
                                              </tr>
                                          ))}
                                          <tr className="border-t-2 border-gray-300 bg-slate-100 print:bg-gray-100">
                                              <td className="py-5 px-6 font-black text-[#32355c] text-right border-r border-gray-200">รวมทุกหน่วยงาน</td>
                                              {crossTabStats.standards.map(std => (
                                                  <td key={std} className="py-5 px-2 text-center font-black text-[#238885] border-r border-gray-200">
                                                      {crossTabStats.totalByStandard[std] > 0 ? crossTabStats.totalByStandard[std] : '-'}
                                                  </td>
                                              ))}
                                              <td className="py-5 px-4 text-center font-black text-[#285c6c] text-xl">{crossTabStats.grandTotal}</td>
                                          </tr>
                                      </tbody>
                                  </table>
                              </div>
                          </div>
                       )}

                       {!dashType && roleCrossTabStats && roleCrossTabStats.deptRoleList.length > 0 && (
                          <div className="bg-white rounded-3xl shadow-sm border-2 border-gray-200 overflow-hidden mb-8 pdf-no-break print:border-gray-400 mt-8">
                              <div className="bg-[#285c6c] px-6 py-5 border-b border-gray-200 font-bold text-white text-xl flex items-center gap-3 print:bg-gray-100 print:text-black">
                                  <Users className="w-7 h-7 text-[#e9c460] print:hidden"/> สรุปจำนวนผู้รับการประเมิน (คน/เหตุการณ์) แยกตามหน่วยงาน, ตำแหน่ง (มาตรฐาน 16-17)
                              </div>
                              <div className="p-5 bg-slate-50 border-b border-gray-200 text-sm font-medium text-slate-600 print:bg-white print:text-black leading-relaxed">
                                  <strong className="text-slate-800 text-base mb-2 block">สัญลักษณ์มาตรฐาน:</strong>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                      {roleCrossTabStats.standards.map((std, i) => (
                                          <div key={std} className="flex items-start gap-2">
                                             <span className="font-black text-[#32355c] bg-[#e9c460] px-2 py-0.5 rounded text-xs min-w-[24px] text-center">{i+16}</span>
                                             <span className="font-bold text-sm">{std}</span>
                                          </div>
                                      ))}
                                  </div>
                                  <div className="mt-4 pt-4 border-t border-gray-200">
                                      <strong className="text-slate-800 text-base mb-2 block">เกณฑ์การประเมิน (ไฮไลท์สีแดงเมื่อไม่ผ่านเกณฑ์):</strong>
                                      <ul className="list-disc pl-5 text-sm space-y-1">
                                          <li><span className="font-bold">มาตรฐาน 16-17 :</span> ไม่น้อยกว่าร้อยละ 50 ของจำนวนเจ้าหน้าที่ <span className="text-rose-500 font-bold text-xs ml-1">(※ ปัจจุบันตั้งตัวเลขเจ้าหน้าที่จำลองไว้ที่ 20 คน สามารถแจ้งแก้ไขได้ภายหลัง)</span></li>
                                      </ul>
                                  </div>
                              </div>
                              <div className="p-0 overflow-x-auto">
                                  <table className="w-full text-left border-collapse min-w-[800px]">
                                      <thead>
                                          <tr className="text-slate-600 text-base border-b-2 border-gray-200 bg-gray-50 print:bg-white print:text-black print:border-b-gray-300">
                                              <th className="py-4 px-6 font-bold w-[200px] border-r border-gray-200">หน่วยงาน</th>
                                              <th className="py-4 px-6 font-bold w-[200px] border-r border-gray-200">ตำแหน่ง</th>
                                              {roleCrossTabStats.standards.map((std, i) => (
                                                  <th key={std} className="py-4 px-4 font-bold text-center border-r border-gray-200" title={std}>{i+16}</th>
                                              ))}
                                              <th className="py-4 px-4 font-bold text-center bg-[#285c6c]/10 text-[#285c6c]">รวม</th>
                                          </tr>
                                      </thead>
                                      <tbody>
                                          {roleCrossTabStats.deptRoleList.map((stat, idx) => {
                                              const isFirstOfDept = idx === 0 || roleCrossTabStats.deptRoleList[idx - 1].department !== stat.department;
                                              const rowsInDept = roleCrossTabStats.deptRoleList.filter(s => s.department === stat.department).length;

                                              return (
                                              <tr key={`${stat.department}_${stat.role}`} className={`border-b border-gray-100 last:border-0 print:border-gray-200 hover:bg-slate-50`}>
                                                  {isFirstOfDept && (
                                                      <td rowSpan={rowsInDept} className="py-4 px-6 font-bold text-slate-800 border-r border-gray-100 align-top bg-white print:bg-transparent">{stat.department}</td>
                                                  )}
                                                  <td className="py-4 px-6 font-medium text-slate-700 border-r border-gray-100">{stat.role}</td>
                                                  {roleCrossTabStats.standards.map((std, i) => {
                                                      const target = getCriteriaTarget(i + 16);
                                                      const val = stat[std] || 0;
                                                      const isPass = val >= target;
                                                      
                                                      return (
                                                          <td key={std} className="py-4 px-4 text-center text-slate-600 border-r border-gray-100">
                                                              {val > 0 ? (
                                                                  <span className={`font-bold px-3 py-1.5 rounded-md ${isPass ? 'text-[#285c6c] bg-[#285c6c]/10' : 'text-red-600 bg-red-100'}`}>
                                                                      {val}
                                                                  </span>
                                                              ) : (
                                                                  <span className={`font-bold px-3 py-1.5 rounded-md ${isPass ? 'text-gray-300' : 'text-red-500 bg-red-50'}`}>
                                                                      {val === 0 && target > 0 ? '0' : '-'}
                                                                  </span>
                                                              )}
                                                          </td>
                                                      );
                                                  })}
                                                  <td className="py-4 px-4 text-center font-black text-[#285c6c] bg-[#285c6c]/5">{stat.total}</td>
                                              </tr>
                                          )})}
                                          <tr className="border-t-2 border-gray-300 bg-slate-100 print:bg-gray-100">
                                              <td colSpan="2" className="py-5 px-6 font-black text-[#32355c] text-right border-r border-gray-200">รวมทุกหน่วยงานและตำแหน่ง</td>
                                              {roleCrossTabStats.standards.map(std => (
                                                  <td key={std} className="py-5 px-4 text-center font-black text-[#285c6c] border-r border-gray-200">
                                                      {roleCrossTabStats.totalByStandard[std] > 0 ? roleCrossTabStats.totalByStandard[std] : '-'}
                                                  </td>
                                              ))}
                                              <td className="py-5 px-4 text-center font-black text-[#285c6c] text-xl">{roleCrossTabStats.grandTotal}</td>
                                          </tr>
                                      </tbody>
                                  </table>
                              </div>
                          </div>
                       )}

                       {commentRecords.length > 0 && (
                          <div className="bg-white rounded-3xl shadow-sm border-2 border-gray-200 overflow-hidden mb-8 pdf-no-break print:border-gray-400 mt-8">
                              <div className="bg-[#285c6c] px-6 py-5 border-b border-gray-200 font-bold text-white text-xl flex items-center gap-3 print:bg-gray-100 print:text-black">
                                  <FileText className="w-7 h-7 text-[#e9c460] print:hidden"/> สรุปความเห็นการนิเทศ (ข้อชื่นชม / ข้อเสนอแนะ) — {commentRecords.length} รายการ
                              </div>
                              <div className="p-5 space-y-4">
                                  {commentRecords.map(r => (
                                     <div key={r.id} className="border-2 border-gray-200 rounded-2xl p-5 print:border-gray-300 pdf-no-break">
                                         <div className="flex flex-wrap items-center gap-2 mb-3 text-sm font-bold">
                                             <span className="bg-[#285c6c]/10 text-[#285c6c] px-3 py-1 rounded-lg">{r.department || '-'}</span>
                                             <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-lg">แบบ: {r.assessmentType || '-'}</span>
                                             <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-lg">ผู้ประเมิน: {r.assessorName || '-'}</span>
                                             <span className="bg-slate-100 text-slate-500 px-3 py-1 rounded-lg">{r.timestampStr || new Date(r.id).toLocaleDateString('th-TH')}</span>
                                         </div>
                                         {r.commendation && String(r.commendation).trim() && (
                                            <div className="mb-2 text-lg leading-relaxed"><span className="font-bold text-[#238885]">💚 ข้อชื่นชม:</span> <span className="text-slate-800 whitespace-pre-wrap">{r.commendation}</span></div>
                                         )}
                                         {r.suggestion && String(r.suggestion).trim() && (
                                            <div className="text-lg leading-relaxed"><span className="font-bold text-[#c2651b]">📝 ข้อเสนอแนะ:</span> <span className="text-slate-800 whitespace-pre-wrap">{r.suggestion}</span></div>
                                         )}
                                     </div>
                                  ))}
                              </div>
                          </div>
                       )}

                    </main>
                 </div>
               )}
               {(records.length > 0 || (!dashType && (crossTabStats.deptList.length > 0 || roleCrossTabStats.deptRoleList.length > 0))) && (
                  <div className="max-w-7xl mx-auto w-full px-4 mt-8 mb-10 print:hidden flex flex-wrap justify-end gap-4">
                     <button onClick={handleExportHospitalExcel} className="flex items-center justify-center gap-2 px-8 py-3.5 bg-[#8ab278] text-white rounded-xl font-bold text-lg hover:bg-[#729c60] transition-colors shadow-md hover:shadow-lg"><Download className="w-6 h-6" /> Export Excel</button>
                     <button onClick={handleGenerateHospitalPDF} disabled={isGeneratingPDF} className={`flex items-center justify-center gap-2 px-8 py-3.5 text-white rounded-xl font-black text-lg shadow-lg transition-all hover:shadow-xl hover:brightness-110 ${isGeneratingPDF ? 'bg-slate-400 cursor-not-allowed' : 'bg-gradient-to-r from-[#16bba6] via-[#238885] to-[#285c6c]'}`}><Loader2 className={`w-6 h-6 animate-spin ${!isGeneratingPDF && 'hidden'}`} /><FileText className={`w-6 h-6 ${isGeneratingPDF && 'hidden'}`} /> พรีวิว &amp; บันทึก (PDF / JPG / พิมพ์)</button>
                  </div>
               )}
                  </div>
               </div>
            </div>
         );
      }

      // ===================================================================
      // เมนู "การนิเทศ ICN": แสดงหน่วยงานที่ประเมินแล้ว + พิมพ์ผลการประเมินรายครั้ง
      // ===================================================================
      const ICNView = () => {
         const [icnSearch, setIcnSearch] = useState("");
         const [icnYear, setIcnYear] = useState("all");
         const [expanded, setExpanded] = useState({});

         const icnYears = useMemo(() => {
            const ys = new Set();
            hospitalRecords.forEach(r => { const d = new Date(r.id); if (!isNaN(d.getTime())) ys.add(d.getFullYear().toString()); });
            return Array.from(ys).sort().reverse();
         }, [hospitalRecords]);

         // จัดกลุ่มบันทึกตามหน่วยงาน (เฉพาะที่ผู้ประเมินชื่อ "ICN" และหน่วยงานที่ถูกประเมินแล้ว)
         const deptGroups = useMemo(() => {
            const map = {};
            hospitalRecords.forEach(r => {
               if (String(r.assessorName || '').trim().toLowerCase() !== 'icn') return; // เฉพาะผู้ประเมินชื่อ ICN
               if (!r.department || r.department === '-') return;
               const d = new Date(r.id);
               const y = isNaN(d.getTime()) ? "" : d.getFullYear().toString();
               if (icnYear !== "all" && y !== icnYear) return;
               if (!map[r.department]) map[r.department] = [];
               map[r.department].push(r);
            });
            let arr = Object.keys(map).map(dept => {
               const recs = map[dept].slice().sort((a, b) => b.id - a.id);
               let e = 0, f = 0;
               recs.forEach(r => { const p = parseFloat(r.overallSummaryData?.grandSummary?.percentage || 0); if (!isNaN(p)) { e += p; f++; } });
               return { department: dept, records: recs, count: recs.length, deptType: recs[0]?.deptType || '-', avg: f > 0 ? (e / f).toFixed(2) : '0' };
            });
            const q = icnSearch.trim().toLowerCase();
            if (q) arr = arr.filter(g => g.department.toLowerCase().includes(q));
            arr.sort((a, b) => a.department.localeCompare(b.department, 'th'));
            return arr;
         }, [hospitalRecords, icnYear, icnSearch]);

         const totalAssessments = useMemo(() => deptGroups.reduce((s, g) => s + g.count, 0), [deptGroups]);

         // สร้างข้อมูลผลการประเมิน "รายครั้ง" สำหรับทำ PDF
         const getRecordResultData = (r) => {
            const wsData = [];
            wsData.push(["สรุปผลการประเมิน", "โรงพยาบาลศรีสังวรสุโขทัย"]); // มาร์กเกอร์ให้ข้ามหัวเรื่องซ้ำ
            wsData.push([]);
            const dateStr = r.timestampStr || new Date(r.id).toLocaleString('th-TH');
            wsData.push(["ข้อมูลการประเมิน"]);
            wsData.push(["แบบประเมิน", r.assessmentType || '-']);
            wsData.push(["หน่วยงานที่รับการประเมิน", r.department || '-']);
            wsData.push(["ประเภทหน่วยงาน", r.deptType || '-']);
            if (r.evaluateeRole) wsData.push(["ตำแหน่งผู้รับการประเมิน", r.evaluateeRole]);
            wsData.push(["ผู้ประเมิน (ICN)", r.assessorName || '-']);
            wsData.push(["วันที่ประเมิน", dateStr]);
            wsData.push(["จำนวนผู้รับการประเมิน", (r.numPeople || '-') + " คน/เหตุการณ์"]);
            wsData.push(["ร้อยละเฉลี่ยรวม", fmtPct(r.overallSummaryData?.grandSummary?.percentage || '0') + "%"]);

            const secs = r.overallSummaryData?.aggSectionScores || [];
            const hasItems = secs.some(s => (s.items || []).length > 0);
            if (hasItems) {
               wsData.push([]);
               wsData.push(["รายการประเมิน", "ปฏิบัติ", "ไม่ปฏิบัติ", "ร้อยละ"]);
               secs.forEach(sec => {
                  wsData.push([sec.title]);
                  (sec.items || []).forEach(it => {
                     wsData.push([`${it.id}  ${it.text}`, (it.done != null ? it.done : 0), (it.notDone != null ? it.notDone : 0), fmtPct(it.percent != null ? it.percent : 0) + "%"]);
                  });
               });
               wsData.push([]);
               wsData.push(["สรุปคะแนนรายหมวด", "คะแนนเต็ม", "คะแนนที่ได้", "ร้อยละเฉลี่ย"]);
               secs.forEach(sec => wsData.push([sec.title, sec.fullScore || 0, sec.earnedScore || 0, fmtPct(sec.percentage || 0) + "%"]));
               const g = r.overallSummaryData.grandSummary || {};
               wsData.push(["รวมทั้งหมด", g.fullScore || 0, g.earnedScore || 0, fmtPct(g.percentage || 0) + "%"]);
            }

            if ((r.commendation && String(r.commendation).trim()) || (r.suggestion && String(r.suggestion).trim())) {
               wsData.push([]);
               wsData.push(["สรุปความเห็นการนิเทศ (ข้อชื่นชม / ข้อเสนอแนะ)"]);
               if (r.commendation && String(r.commendation).trim()) wsData.push(['!!NARRATIVE!!💚 ข้อชื่นชม: ' + r.commendation]);
               if (r.suggestion && String(r.suggestion).trim()) wsData.push(['!!NARRATIVE!!📝 ข้อเสนอแนะ: ' + r.suggestion]);
            }
            return wsData;
         };

         const handlePrintRecord = (r) => {
            const wsData = getRecordResultData(r);
            const nm = String(r.assessorName || '').trim();
            const signers = (signatures || []).filter(s => String(s.name).trim() === nm);
            const html = buildHTMLFromData(wsData, "สรุปผลการประเมินการนิเทศ IC", `${r.department || ''}${r.assessmentType ? ' · ' + r.assessmentType : ''}`, buildSignatureHtml(signers));
            setPdfPreviewState({ isOpen: true, htmlContent: html, filename: `ผลการประเมิน_${r.department || ''}_${r.assessmentType || ''}_${new Date(r.id).getTime()}.pdf` });
         };

         return (
            <div className="flex flex-col items-center w-full">
               {isFetchingBackup && hospitalRecords.length === 0 && (
                  <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-200 w-full max-w-6xl mx-auto mt-8 flex flex-col items-center px-4">
                     <Loader2 className="w-12 h-12 animate-spin text-[#238885] mb-4" />
                     <h2 className="text-2xl font-bold text-slate-800">กำลังดึงข้อมูลจาก Cloud...</h2>
                  </div>
               )}

               <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-200 mt-8 mb-4 w-full max-w-6xl mx-auto px-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5 border-b pb-4">
                     <div className="flex items-center gap-3 text-slate-800 font-bold text-xl">
                        <Building2 className="w-7 h-7 text-[#16bba6]" /> การนิเทศ ICN — หน่วยงานที่ประเมินแล้ว
                     </div>
                     <button onClick={() => handleFetchBackup(false, false)} disabled={isFetchingBackup} className={`text-white bg-[#238885] hover:bg-[#16bba6] px-5 py-3 rounded-xl text-base flex items-center justify-center gap-2 transition-colors font-bold shadow-md ${isFetchingBackup ? 'opacity-50 cursor-not-allowed' : ''}`}><Loader2 className={`w-5 h-5 animate-spin ${!isFetchingBackup && 'hidden'}`} /><CloudDownload className={`w-5 h-5 ${isFetchingBackup && 'hidden'}`} /> {isFetchingBackup ? 'กำลังดึงข้อมูล...' : 'ดึงข้อมูลจาก Cloud'}</button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                     <div className="sm:col-span-2">
                        <label className="block text-[11px] font-bold text-slate-500 mb-2 uppercase tracking-wide">ค้นหาหน่วยงาน</label>
                        <div className="relative">
                           <Search className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                           <input value={icnSearch} onChange={(e) => setIcnSearch(e.target.value)} placeholder="พิมพ์ชื่อหน่วยงาน..." className="w-full pl-11 pr-3 py-3 border-2 border-gray-200 rounded-xl text-base font-bold text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-gray-50 transition-colors shadow-sm" />
                        </div>
                     </div>
                     <div>
                        <label className="block text-[11px] font-bold text-slate-500 mb-2 uppercase tracking-wide">ปี (พ.ศ.)</label>
                        <select value={icnYear} onChange={(e) => setIcnYear(e.target.value)} className="w-full p-3 border-2 border-gray-200 rounded-xl text-base font-bold text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-white transition-colors shadow-sm"><option value="all">ทุกปี</option>{icnYears.map(y => <option key={y} value={y}>{parseInt(y) + 543}</option>)}</select>
                     </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3 text-sm font-bold">
                     <span className="bg-[#16bba6]/10 text-[#0f8a7c] px-4 py-2 rounded-xl">หน่วยงานที่ประเมินแล้ว: {deptGroups.length}</span>
                     <span className="bg-[#f1a164]/10 text-[#bd570d] px-4 py-2 rounded-xl">การประเมินทั้งหมด: {totalAssessments} ครั้ง</span>
                  </div>
               </div>

               <div className="w-full max-w-6xl mx-auto px-4 flex flex-col gap-4 pb-10">
                  {deptGroups.length === 0 ? (
                     <div className="bg-white rounded-3xl shadow-sm border border-gray-200 p-16 text-center text-slate-500 font-medium text-lg">ยังไม่มีหน่วยงานที่ถูกประเมิน หรือไม่ตรงกับเงื่อนไขที่ค้นหา</div>
                  ) : deptGroups.map(g => {
                     const isOpen = !!expanded[g.department];
                     const scoreColor = getScoreLevelColor(g.avg);
                     return (
                        <div key={g.department} className="bg-white rounded-3xl shadow-sm border-2 border-gray-200 overflow-hidden">
                           <button onClick={() => setExpanded(prev => ({ ...prev, [g.department]: !prev[g.department] }))} className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left hover:bg-slate-50 transition-colors">
                              <div className="flex items-center gap-4 min-w-0">
                                 <span className="shrink-0 w-11 h-11 flex items-center justify-center rounded-2xl bg-[#285c6c]/10 text-[#285c6c]"><Building2 className="w-6 h-6" /></span>
                                 <div className="min-w-0">
                                    <div className="font-black text-lg sm:text-xl text-[#32355c] truncate">{g.department}</div>
                                    <div className="text-sm text-slate-500 font-medium">{g.deptType} · ประเมิน {g.count} ครั้ง</div>
                                 </div>
                              </div>
                              <div className="flex items-center gap-4 shrink-0">
                                 <div className="text-right">
                                    <div className={`text-2xl font-black ${scoreColor.text}`}>{fmtPct(g.avg)}%</div>
                                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">เฉลี่ย</div>
                                 </div>
                                 <ChevronDown className={`w-6 h-6 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                              </div>
                           </button>
                           {isOpen && (
                              <div className="border-t border-gray-100 p-4 sm:p-5 bg-slate-50/50 flex flex-col gap-3">
                                 {g.records.map(r => {
                                    const dateStr = new Date(r.id); const ds = isNaN(dateStr.getTime()) ? (r.timestampStr || '-') : dateStr.toLocaleString('th-TH');
                                    const rc = getScoreLevelColor(r.overallSummaryData?.grandSummary?.percentage || 0);
                                    return (
                                       <div key={r.id} className="bg-white rounded-2xl border border-gray-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                          <div className="min-w-0">
                                             <div className="font-black text-[#285c6c] text-base sm:text-lg">{r.assessmentType || '-'}</div>
                                             <div className="text-sm text-slate-500 font-medium">{ds} · ผู้ประเมิน: {r.assessorName || '-'} · {r.numPeople || '-'} คน/เหตุการณ์</div>
                                          </div>
                                          <div className="flex items-center gap-3 shrink-0 self-end sm:self-auto">
                                             <span className={`text-xl font-black ${rc.text}`}>{fmtPct(r.overallSummaryData?.grandSummary?.percentage || '0')}%</span>
                                             <button onClick={() => handlePrintRecord(r)} disabled={isGeneratingPDF} className={`text-white px-4 py-2.5 rounded-xl text-sm flex items-center gap-2 font-bold shadow-md transition-colors ${isGeneratingPDF ? 'bg-slate-400 cursor-not-allowed' : 'bg-[#f1a164] hover:bg-[#de8f55]'}`}><Printer className="w-5 h-5" /> พิมพ์ผลการประเมิน</button>
                                          </div>
                                       </div>
                                    );
                                 })}
                              </div>
                           )}
                        </div>
                     );
                  })}
               </div>
            </div>
         );
      };

      const HistoryView = () => {
         const [loginUser, setLoginUser] = useState("");         const [loginPass, setLoginPass] = useState("");
         const [loginErr, setLoginErr] = useState("");
         const [historyTab, setHistoryTab] = useState('summary'); // เริ่มต้นที่สรุปภาพรวม (ประเมินตนเอง) — เห็นการ์ดสรุป+ปุ่มพรีวิว/บันทึกทันที; 'records' | 'summary' | 'summaryICN' | 'items'

         const [filterYear, setFilterYear] = useState("all");
         const [filterStartMonth, setFilterStartMonth] = useState("all");
         const [filterEndMonth, setFilterEndMonth] = useState("all");
         const [filterType, setFilterType] = useState("all");
         const [filterDeptType, setFilterDeptType] = useState("all");
         const [filterDept, setFilterDept] = useState("all");
         const [filterRole, setFilterRole] = useState("all"); 
         const [filterAssessor, setFilterAssessor] = useState("all");

         const handleLogin = (e) => {
           e.preventDefault();
           if (['icn', 'ICN', 'Icn'].includes(loginUser) && loginPass === '10725') {
             setIsHistoryAuthenticated(true); setLoginErr("");
           } else { setLoginErr("ชื่อผู้ใช้งานหรือรหัสผ่านไม่ถูกต้อง"); }
         };

         const filterOptions = useMemo(() => {
            const years = new Set(); const depts = new Set(); const roles = new Set(); const assessors = new Set();
            hospitalRecords.forEach(r => {
                const d = new Date(r.id);
                if (!isNaN(d.getTime())) years.add(d.getFullYear().toString());
                if (r.department && r.department !== '-') depts.add(r.department);
                if (r.evaluateeRole) roles.add(r.evaluateeRole); 
                if (r.assessorName && r.assessorName !== '-') assessors.add(r.assessorName);
            });
            return { years: Array.from(years).sort().reverse(), depts: Array.from(depts).sort((a, b) => a.localeCompare(b, 'th')), roles: Array.from(roles).sort((a, b) => a.localeCompare(b, 'th')), assessors: Array.from(assessors).sort((a, b) => a.localeCompare(b, 'th')) };
         }, [hospitalRecords]);

         const filteredRecords = useMemo(() => {
            return hospitalRecords.filter(r => {
                const d = new Date(r.id);
                const rYear = isNaN(d.getTime()) ? "" : d.getFullYear().toString();
                const rMonthInt = isNaN(d.getTime()) ? -1 : (d.getMonth() + 1);

                if (filterYear !== "all" && rYear !== filterYear) return false;
                if (filterStartMonth !== "all" && filterEndMonth !== "all") {
                    const sM = parseInt(filterStartMonth), eM = parseInt(filterEndMonth);
                    if (rMonthInt < sM || rMonthInt > eM) return false;
                } else if (filterStartMonth !== "all" && rMonthInt < parseInt(filterStartMonth)) return false;
                else if (filterEndMonth !== "all" && rMonthInt > parseInt(filterEndMonth)) return false;

                if (filterType !== "all" && r.assessmentType !== filterType) return false;
                if (filterDeptType !== "all" && r.deptType !== filterDeptType) return false;
                if (filterDept !== "all" && r.department !== filterDept) return false;
                if (filterRole !== "all" && r.evaluateeRole !== filterRole) return false; 
                if (filterAssessor !== "all" && r.assessorName !== filterAssessor) return false;
                return true; 
            });
         }, [hospitalRecords, filterYear, filterStartMonth, filterEndMonth, filterType, filterDeptType, filterDept, filterRole, filterAssessor]); 

         // แหล่งข้อมูลของสรุปภาพรวม+กราฟ แยกตามแท็บ: 'summary' = ประเมินตนเอง (ไม่รวม ICN), 'summaryICN' = เฉพาะ ICN
         const summarySource = useMemo(() => {
            const isICN = (r) => String(r.assessorName || '').trim().toLowerCase() === 'icn';
            // ให้สรุป/กราฟ/รายข้อ สอดคล้องกับแดชบอร์ด: ถ้าเปิดโหมดหน่วยเสี่ยง ให้กรองเฉพาะหน่วยเสี่ยงของแต่ละแบบประเมิน
            let base = filteredRecords;
            if (appSettings.riskAvgEnabled) {
               base = base.filter(r => { const _ru = (appSettings.riskUnitsByType || {})[r.assessmentType]; return !(_ru && _ru.length > 0 && !_ru.includes(r.department)); });
            }
            if (historyTab === 'summaryICN') return base.filter(isICN);
            if (historyTab === 'summary') return base.filter(r => !isICN(r));
            return base;
         }, [filteredRecords, historyTab, appSettings]);

         const summaryStats = useMemo(() => {
            if (summarySource.length === 0) return null;
            let totalEarned = 0, totalFull = 0; let validRecordsCount = 0; let totalPeopleCount = 0;
            const typeStats = {};
            const deptTypeByTypeStats = {};
            const deptByTypeStats = {};
            const bundleStatsByType = {};

            if (dynamicChecklists) {
               Object.keys(dynamicChecklists).forEach(t => {
                   typeStats[t] = {count:0, earned:0, full:0, peopleCount:0};
                   deptTypeByTypeStats[t] = {};
                   deptByTypeStats[t] = {};
                   bundleStatsByType[t] = {};
               });
            }

            summarySource.forEach(r => {
               let rEarned = 0, rFull = 0;
               if (r.overallSummaryData && r.overallSummaryData.aggSectionScores) {
                   r.overallSummaryData.aggSectionScores.forEach(sec => {
                       sec.items.forEach(item => {
                           rEarned += (item.done || 0);
                           rFull += ((item.done || 0) + (item.notDone || 0));
                       });
                   });
               }
               if (rFull === 0 && parseFloat(r.overallSummaryData?.grandSummary?.percentage || 0) > 0) {
                   rFull = 100; rEarned = parseFloat(r.overallSummaryData.grandSummary.percentage);
               }

               const numP = parseInt(r.numPeople) || 0;
               const type = r.assessmentType;
               
               if (rFull > 0 && type !== '-') {
                  totalEarned += rEarned; totalFull += rFull; validRecordsCount++; totalPeopleCount += numP;
                  if (!typeStats[type]) {
                      typeStats[type] = {count:0, earned:0, full:0, peopleCount:0};
                      deptTypeByTypeStats[type] = {};
                      deptByTypeStats[type] = {};
                      bundleStatsByType[type] = {};
                  }
                  typeStats[type].count++; typeStats[type].earned += rEarned; typeStats[type].full += rFull; typeStats[type].peopleCount += numP;
                  
                  const dType = r.deptType || 'ไม่ระบุ';
                  if (!deptTypeByTypeStats[type][dType]) deptTypeByTypeStats[type][dType] = { count: 0, earned: 0, full: 0, peopleCount: 0 };
                  deptTypeByTypeStats[type][dType].count++; deptTypeByTypeStats[type][dType].earned += rEarned; deptTypeByTypeStats[type][dType].full += rFull; deptTypeByTypeStats[type][dType].peopleCount += numP;

                  const dept = r.department || 'ไม่ระบุ';
                  const deptKey = `${dType}_${dept}`;
                  if (!deptByTypeStats[type][deptKey]) deptByTypeStats[type][deptKey] = { department: dept, deptType: dType, count: 0, earned: 0, full: 0, peopleCount: 0 };
                  deptByTypeStats[type][deptKey].count++; deptByTypeStats[type][deptKey].earned += rEarned; deptByTypeStats[type][deptKey].full += rFull; deptByTypeStats[type][deptKey].peopleCount += numP;

                  const sections = r.overallSummaryData?.aggSectionScores;
                  if (sections) {
                      const { mapping } = getBundleMappingForType(type);
                      Object.keys(mapping).forEach(bKey => {
                          mapping[bKey].items.forEach(itemId => {
                              sections.forEach(sec => {
                                  const item = sec.items.find(i => String(i.id) === String(itemId).trim());
                                  if (item) {
                                      if (!bundleStatsByType[type][bKey]) bundleStatsByType[type][bKey] = { earned: 0, total: 0 };
                                      let done = item.done !== undefined ? item.done : (item.earned || 0);
                                      let notDone = item.notDone !== undefined ? item.notDone : ((item.total || 0) - (item.earned || 0));
                                      bundleStatsByType[type][bKey].earned += done;
                                      bundleStatsByType[type][bKey].total += done + notDone;
                                  }
                              });
                          });
                      });
                      
                      const uniqueItems = new Set();
                      Object.values(mapping).forEach(c => c.items.forEach(i => uniqueItems.add(String(i).trim())));
                      uniqueItems.forEach(itemId => {
                          sections.forEach(sec => {
                              const item = sec.items.find(i => String(i.id) === itemId);
                              if (item) {
                                  if (!bundleStatsByType[type]['OVERALL']) bundleStatsByType[type]['OVERALL'] = { earned: 0, total: 0 };
                                  let done = item.done !== undefined ? item.done : (item.earned || 0);
                                  let notDone = item.notDone !== undefined ? item.notDone : ((item.total || 0) - (item.earned || 0));
                                  bundleStatsByType[type]['OVERALL'].earned += done;
                                  bundleStatsByType[type]['OVERALL'].total += done + notDone;
                              }
                          });
                      });
                  }
               }
            });

            const overallAvg = totalFull > 0 ? ((totalEarned / totalFull) * 100).toFixed(2) : 0;
            const typeAverages = Object.keys(typeStats).map(key => ({ type: key, count: typeStats[key].count, peopleCount: typeStats[key].peopleCount, avg: typeStats[key].full > 0 ? ((typeStats[key].earned / typeStats[key].full) * 100).toFixed(2) : 0 })).filter(stat => stat.count > 0);

            const deptTypeAveragesByType = {};
            Object.keys(deptTypeByTypeStats).forEach(type => {
                const dTypeArr = Object.keys(deptTypeByTypeStats[type]).map(key => ({ deptType: key, count: deptTypeByTypeStats[type][key].count, peopleCount: deptTypeByTypeStats[type][key].peopleCount, avg: deptTypeByTypeStats[type][key].full > 0 ? ((deptTypeByTypeStats[type][key].earned / deptTypeByTypeStats[type][key].full) * 100).toFixed(2) : 0 })).sort((a, b) => a.deptType.localeCompare(b.deptType, 'th'));
                if (dTypeArr.length > 0) deptTypeAveragesByType[type] = dTypeArr;
            });

            const deptAveragesByType = {};
            Object.keys(deptByTypeStats).forEach(type => {
                const deptArr = Object.keys(deptByTypeStats[type]).map(key => ({ department: deptByTypeStats[type][key].department, deptType: deptByTypeStats[type][key].deptType, count: deptByTypeStats[type][key].count, peopleCount: deptByTypeStats[type][key].peopleCount, avg: deptByTypeStats[type][key].full > 0 ? ((deptByTypeStats[type][key].earned / deptByTypeStats[type][key].full) * 100).toFixed(2) : 0 })).sort((a, b) => { if (a.deptType === b.deptType) return a.department.localeCompare(b.department, 'th'); return a.deptType.localeCompare(b.deptType, 'th'); }); 
                if (deptArr.length > 0) deptAveragesByType[type] = deptArr;
            });

            const bundleAveragesByType = {};
            Object.keys(bundleStatsByType).forEach(type => {
                if (Object.keys(bundleStatsByType[type]).length > 0) {
                    bundleAveragesByType[type] = {};
                    Object.keys(bundleStatsByType[type]).forEach(bKey => {
                        const stats = bundleStatsByType[type][bKey];
                        bundleAveragesByType[type][bKey] = { earned: stats.earned, total: stats.total, percent: stats.total > 0 ? ((stats.earned / stats.total) * 100).toFixed(2) : 0 };
                    });
                }
            });

            return { overallAvg, typeAverages, deptTypeAveragesByType, deptAveragesByType, bundleAveragesByType, totalRecords: validRecordsCount, totalPeople: totalPeopleCount };
         }, [summarySource, dynamicChecklists]);

         // --- ข้อมูลสำหรับกราฟภาพรวม: รวมทุกแบบประเมิน จำแนกตามประเภทหน่วยงาน/หน่วยงาน/แบบประเมิน/รายเดือน ---
         const chartData = useMemo(() => {
            const recEF = (r) => {
               let e = 0, f = 0;
               if (r.overallSummaryData && r.overallSummaryData.aggSectionScores) {
                  r.overallSummaryData.aggSectionScores.forEach(sec => (sec.items || []).forEach(it => { e += (it.done || 0); f += ((it.done || 0) + (it.notDone || 0)); }));
               }
               if (f === 0 && parseFloat(r.overallSummaryData?.grandSummary?.percentage || 0) > 0) { f = 100; e = parseFloat(r.overallSummaryData.grandSummary.percentage); }
               return { e, f };
            };
            const byDeptTypeMap = {}, byDeptMap = {}, byTypeMap = {}, byMonthMap = {};
            const thM = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
            const add = (m, k) => { if (!m[k]) m[k] = { e: 0, f: 0, count: 0 }; return m[k]; };
            summarySource.forEach(r => {
               const { e, f } = recEF(r);
               if (f <= 0) return;
               const o1 = add(byDeptTypeMap, r.deptType || 'ไม่ระบุ'); o1.e += e; o1.f += f; o1.count++;
               const o2 = add(byDeptMap, r.department || 'ไม่ระบุ'); o2.e += e; o2.f += f; o2.count++;
               if (r.assessmentType && r.assessmentType !== '-') { const o3 = add(byTypeMap, r.assessmentType); o3.e += e; o3.f += f; o3.count++; }
               const d = new Date(r.id);
               if (!isNaN(d.getTime())) {
                  const ym = d.getFullYear() * 12 + d.getMonth();
                  if (!byMonthMap[ym]) byMonthMap[ym] = { e: 0, f: 0, count: 0, label: `${thM[d.getMonth()]} ${(d.getFullYear() + 543).toString().slice(-2)}` };
                  byMonthMap[ym].e += e; byMonthMap[ym].f += f; byMonthMap[ym].count++;
               }
            });
            const toArr = (m) => Object.keys(m).map(k => ({ label: k, value: m[k].f > 0 ? ((m[k].e / m[k].f) * 100).toFixed(2) : 0, count: m[k].count }));
            return {
               byDeptType: toArr(byDeptTypeMap).sort((a, b) => a.label.localeCompare(b.label, 'th')),
               byDept: toArr(byDeptMap).sort((a, b) => parseFloat(b.value) - parseFloat(a.value)),
               byType: toArr(byTypeMap).sort((a, b) => parseFloat(b.value) - parseFloat(a.value)),
               byMonth: Object.keys(byMonthMap).map(Number).sort((a, b) => a - b).map(ym => ({ label: byMonthMap[ym].label, value: byMonthMap[ym].f > 0 ? ((byMonthMap[ym].e / byMonthMap[ym].f) * 100).toFixed(2) : 0, count: byMonthMap[ym].count }))
            };
         }, [summarySource]);

         // สรุปภาพรวม "รายข้อ": รวมปฏิบัติ/ไม่ปฏิบัติ/NA ของแต่ละข้อจากทุก record ที่กรองอยู่ แล้วคิดร้อยละ (NA ไม่นับในตัวหาร)
         const itemSummary = useMemo(() => {
            // lookup ข้อความรายข้อ/ชื่อหมวด จากแบบประเมินจริง (dynamicChecklists)
            const lookup = {};
            if (dynamicChecklists) Object.keys(dynamicChecklists).forEach(type => {
               lookup[type] = { sections: {}, items: {} };
               (dynamicChecklists[type] || []).forEach(sec => {
                  lookup[type].sections[String(sec.id)] = sec.title || '';
                  (sec.items || []).forEach(it => { lookup[type].items[String(it.id)] = it.text || ''; });
               });
            });
            const typeMap = {};
            summarySource.forEach(r => {
               const type = r.assessmentType || 'ไม่ระบุ';
               const secs = r.overallSummaryData?.aggSectionScores || [];
               if (!secs.length) return;
               if (!typeMap[type]) typeMap[type] = { type, count: 0, sections: {} };
               typeMap[type].count += 1;
               secs.forEach(sec => {
                  const sid = String(sec.id);
                  if (!typeMap[type].sections[sid]) typeMap[type].sections[sid] = { id: sid, title: sec.title || (lookup[type] && lookup[type].sections[sid]) || '', items: {} };
                  else if (!typeMap[type].sections[sid].title && sec.title) typeMap[type].sections[sid].title = sec.title;
                  (sec.items || []).forEach(it => {
                     const iid = String(it.id);
                     const acc = typeMap[type].sections[sid].items[iid] || (typeMap[type].sections[sid].items[iid] = { id: iid, done: 0, notDone: 0, na: 0 });
                     acc.done += parseInt(it.done) || 0;
                     acc.notDone += parseInt(it.notDone) || 0;
                     acc.na += parseInt(it.na) || 0;
                  });
               });
            });
            return Object.values(typeMap).map(t => {
               const sections = Object.values(t.sections).map(sec => {
                  const items = Object.values(sec.items).map(it => {
                     const denom = it.done + it.notDone;
                     return { ...it, text: (lookup[t.type] && lookup[t.type].items[it.id]) || '', denom, percent: denom > 0 ? (it.done / denom) * 100 : null };
                  }).sort((a, b) => (parseFloat(a.id) || 0) - (parseFloat(b.id) || 0));
                  return { id: sec.id, title: sec.title || (lookup[t.type] && lookup[t.type].sections[sec.id]) || ('หมวด ' + sec.id), items };
               }).sort((a, b) => (parseFloat(a.id) || 0) - (parseFloat(b.id) || 0));
               return { type: t.type, count: t.count, sections };
            }).sort((a, b) => a.type.localeCompare(b.type, 'th'));
         }, [summarySource, dynamicChecklists]);

         const getHistoryExcelData = () => {
             const wsData = [];
             wsData.push(["ประวัติการบันทึกการประเมินมาตรฐาน IC", "โรงพยาบาลศรีสังวรสุโขทัย"]);
             wsData.push([]);
             wsData.push(["ข้อมูลอัปเดต ณ วันที่", `${new Date().toLocaleString('th-TH')} น.`]);
             wsData.push([]);
             wsData.push(["วัน/เวลาที่บันทึก", "แบบประเมิน", "ประเภท", "หน่วยงาน", "ผู้ประเมิน", "จำนวน (คน/เหตุการณ์)", "ร้อยละเฉลี่ย"]);
             
             if (filteredRecords.length === 0) {
                 wsData.push(["ไม่พบข้อมูล", "", "", "", "", "", ""]);
             } else {
                 filteredRecords.slice().reverse().forEach(r => {
                     const dateObj = new Date(r.id); 
                     const dateStr = isNaN(dateObj.getTime()) ? '-' : dateObj.toLocaleString('th-TH');
                     wsData.push([
                         dateStr,
                         r.assessmentType,
                         r.deptType,
                         r.department,
                         r.assessorName,
                         r.numPeople,
                         `${fmtPct(r.overallSummaryData?.grandSummary?.percentage || '0')}%`
                     ]);
                 });
             }
             return wsData;
         };

         const handleExportHistoryExcel = () => {
            const wsData = getHistoryExcelData();
            if (wsData.length === 0) return;
            const wb = XLSX.utils.book_new();
            const ws = XLSX.utils.aoa_to_sheet(wsData);
            XLSX.utils.book_append_sheet(wb, ws, "ประวัติการประเมิน");
            XLSX.writeFile(wb, `ประวัติการประเมิน_${new Date().getTime()}.xlsx`);
         };

         // พรีวิว PDF ตามแท็บย่อยที่เลือก: รายการบันทึก (ตาราง) / สรุปภาพรวม (กราฟเหมือนบนจอ) / สรุป ICN (กราฟ)
         // พรีวิว/บันทึก "การ์ดเดียว" (ไว้แคปไปทำสไลด์) — ห่อการ์ดลงหน้าเดี่ยวพอดีเนื้อหา แล้วเปิด Modal เดิม (JPG/PDF/พิมพ์)
         const previewCard = (innerHtml, filename) => {
            const page = `<div style="background-color:#cbd5e1; padding:30px 18px; display:flex; justify-content:center;" id="pdf-pages-container"><div class="pdf-page" style="width:794px; background:#fff; padding:30px 34px; box-sizing:border-box; box-shadow:0 4px 6px rgba(0,0,0,0.2); font-family:'Sarabun', sans-serif; color:#000;">${innerHtml}</div></div>`;
            setPdfPreviewState({ isOpen: true, htmlContent: page, filename });
         };
         // ปุ่มเล็กมุมขวาบนของแต่ละการ์ด
         const cardSaveBtn = (innerHtml, filename) => (
            <button type="button" onClick={() => previewCard(innerHtml, filename)} title="พรีวิว & บันทึกการ์ดนี้ (สำหรับทำสไลด์)" className="print:hidden shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-[#16bba6] to-[#285c6c] hover:brightness-110 shadow-sm transition-all">
               <Download className="w-4 h-4" /> พรีวิว &amp; บันทึก
            </button>
         );
         // ห่อการ์ดกราฟแท่ง/เส้นเป็น HTML หน้าเดี่ยว (หัวเรื่อง + กราฟ + legend) ให้เหมือนบนจอ
         const barCardHtml = (title, subtitle, arr) => chartCardHTML(title, subtitle, barChartHTML(arr), true);
         const lineCardHtml = (title, subtitle, arr) => chartCardHTML(title, subtitle, lineChartHTML(arr), false);
         const _ts = () => new Date().getTime();
         // การ์ด Bundle เป็น HTML หน้าเดี่ยว (กล่อง Bundle + กล่องภาพรวม)
         const bundleSectionHtml = (type, keys, mapping, agg, itemCount) => {
            const _e = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            const boxes = keys.map(k => {
               const cfg = mapping[k] || {}, d = agg[k] || {};
               const pct = fmtPct(d.percent || 0);
               return `<div style="flex:1 1 160px; max-width:200px; border:2px solid #285c6c; border-radius:16px; padding:12px; text-align:center; background:#285c6c; color:#fff; -webkit-print-color-adjust:exact; print-color-adjust:exact;"><div style="font-size:26pt; font-weight:900; line-height:1;">${_e(k)}</div><div style="font-size:10pt; font-weight:700; margin-top:6px; color:rgba(255,255,255,.92);">${_e(cfg.label || '')}</div><div style="font-size:8pt; font-weight:700; margin-top:6px; background:rgba(0,0,0,.2); padding:3px 8px; border-radius:999px;">ข้อ: ${_e((cfg.items || []).join(', '))}</div><div style="margin-top:10px; background:rgba(0,0,0,.14); border-radius:12px; padding:8px;"><div style="font-size:22pt; font-weight:900; line-height:1;">${pct}%</div><div style="font-size:9pt; font-weight:700; margin-top:4px; color:rgba(255,255,255,.85);">ผ่าน: ${d.earned || 0}/${d.total || 0}</div></div></div>`;
            }).join('');
            const overall = fmtPct(agg.OVERALL?.percent || 0);
            return `<div><div style="font-size:17pt; font-weight:900; color:#285c6c; border-bottom:2px solid #eef2f6; padding-bottom:10px; margin-bottom:16px;">ภาพรวมการปฏิบัติตาม Bundle - ${_e(type)}</div><div style="display:flex; flex-wrap:wrap; gap:12px; justify-content:center;">${boxes}</div><div style="margin-top:20px; background:#f8fafc; border:2px solid #e5e7eb; border-radius:16px; padding:16px 20px; display:flex; justify-content:space-between; align-items:center;"><div><div style="font-size:14pt; font-weight:900; color:#1e293b;">คะแนน Bundle เฉลี่ยภาพรวม (${_e(type)}) <span style="font-size:11pt; font-weight:700; color:#64748b;">(รวม ${itemCount} ข้อ)</span></div><div style="font-size:11pt; font-weight:700; color:#c2651b; margin-top:4px;">ร้อยละของส่วนที่เหลือ: ${100 - (parseInt(agg.OVERALL?.percent) || 0)}%</div></div><div style="font-size:30pt; font-weight:900; color:#238885;">${overall}%</div></div></div>`;
         };
         // ตัวสำรองว่าง: ให้การ์ดสรุป + ปุ่มพรีวิว/บันทึก แสดงได้เสมอแม้ยังไม่มีข้อมูล (ไม่มีเงื่อนไข)
         const EMPTY_SUMMARY = { totalRecords: 0, totalPeople: 0, overallAvg: 0, typeAverages: [], deptTypeAveragesByType: {}, deptAveragesByType: {}, bundleAveragesByType: {} };
         const summaryView = summaryStats || EMPTY_SUMMARY;

         const handleGenerateHistoryPDF = () => {
            const isSummary = historyTab === 'summary' || historyTab === 'summaryICN';
            const historySigners = (src) => (signatures || []).filter(s => { const nm = String(s.name).trim(); return src.some(r => String(r.assessorName || '').trim() === nm); });
            // หมายเหตุหน่วยเสี่ยง (ตัวหาร) — ติดท้ายเมื่อเปิดโหมดเฉลี่ยเฉพาะหน่วยเสี่ยง (ใช้กับแท็บสรุป/รายข้อ)
            const riskNoteHtml = () => {
               if (!appSettings.riskAvgEnabled) return '';
               const byType = appSettings.riskUnitsByType || {};
               const lines = [];
               Object.keys(byType).forEach(t => { if ((byType[t] || []).length) lines.push(`<b>${t}</b>: ${byType[t].join(', ')}`); });
               if (!lines.length) return '';
               return `<div style="margin-top:18px;padding:14px 18px;border:2px dashed #e9c460;border-radius:14px;background:#fffbea;font-family:'Sarabun',sans-serif;font-size:11pt;color:#6b5600;line-height:1.6;"><b>หมายเหตุ:</b> สรุป/กราฟนี้คิด<u>เฉพาะหน่วยเสี่ยง (ตัวหาร)</u> ดังนี้<br>${lines.join('<br>')}</div>`;
            };

            if (isSummary) {
               if (!summaryStats || summaryStats.totalRecords === 0) {
                  showPopup({ title: 'ไม่มีข้อมูล', message: 'ยังไม่มีข้อมูลสำหรับสรุปภาพรวมตามเงื่อนไขที่เลือก', type: 'info' });
                  return;
               }
               const scope = historyTab === 'summaryICN' ? 'การนิเทศโดย ICN' : 'การประเมินตนเอง';
               const st = summaryStats;
               const blocks = [{ h: 165, html: overviewCardsHTML(st) }];
               // การ์ดกราฟแท่ง: ถ้าแท่งเยอะ (>10) การ์ดสูงขึ้น เพราะป้ายชื่อหมุนแนวตั้ง
               const barCard = (title, sub, arr) => blocks.push({ h: arr.length > 10 ? 480 : 400, html: chartCardHTML(title, sub, barChartHTML(arr), true) });
               if (chartData.byDeptType.length) barCard('คะแนนเฉลี่ยการปฏิบัติ แยกตามประเภทหน่วยงาน', 'IPD / OPD / กลุ่มงานให้บริการผู้ป่วย', chartData.byDeptType);
               if (chartData.byType.length) barCard('คะแนนเฉลี่ยการปฏิบัติ แยกตามแบบประเมิน', 'เรียงจากมากไปน้อย', chartData.byType);
               if (chartData.byMonth.length) blocks.push({ h: 340, html: chartCardHTML('แนวโน้มร้อยละเฉลี่ยรายเดือน', 'พัฒนาการการปฏิบัติตามช่วงเวลา', lineChartHTML(chartData.byMonth), false) });
               if (st.typeAverages && st.typeAverages.length) barCard('คะแนนเฉลี่ยแยกตามประเภทแบบประเมิน', '', st.typeAverages.map(s => ({ label: s.type, value: s.avg, count: s.count, people: s.peopleCount })));
               Object.keys(st.deptTypeAveragesByType || {}).forEach(type => { const arr = st.deptTypeAveragesByType[type]; if (arr && arr.length) barCard(`คะแนนเฉลี่ยแยกตามประเภทหน่วยงาน - ${type}`, '', arr.map(s => ({ label: s.deptType, value: s.avg, count: s.count, people: s.peopleCount }))); });
               Object.keys(st.deptAveragesByType || {}).forEach(type => { const arr = st.deptAveragesByType[type]; if (arr && arr.length) barCard(`คะแนนเฉลี่ยแยกตามหน่วยงาน - ${type}`, '', arr.map(s => ({ label: s.department, value: s.avg, count: s.count, people: s.peopleCount }))); });
               const _rn = riskNoteHtml();
               if (_rn) blocks.push({ h: 150, html: _rn });
               const sigHtml = buildSignatureHtml(historySigners(summarySource));
               if (sigHtml) blocks.push({ h: 230, html: sigHtml });
               const html = buildChartPages("สรุปภาพรวมผลการประเมินมาตรฐาน IC", `โรงพยาบาลศรีสังวรสุโขทัย — ${scope}`, blocks);
               const fnamePrefix = historyTab === 'summaryICN' ? 'สรุปภาพรวม_ICN' : 'สรุปภาพรวม_ประเมินตนเอง';
               setPdfPreviewState({ isOpen: true, htmlContent: html, filename: `${fnamePrefix}_${new Date().getTime()}.pdf` });
               return;
            }

            if (historyTab === 'items') {
               if (!itemSummary.length) { showPopup({ title: 'ไม่มีข้อมูล', message: 'ยังไม่มีข้อมูลสำหรับสรุปรายข้อตามเงื่อนไขที่เลือก', type: 'info' }); return; }
               // พรีเมียมแบบ Dashboard: การ์ดแยกตามแบบประเมิน + แถบร้อยละสีตามเกณฑ์ (ตรงกับตารางบนหน้าจอ)
               const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
               const ROWH = 34, SECH = 32, CHUNK = 16;
               const thead = `<thead><tr style="background:#e2e8f0;color:#334155;font-size:10pt;-webkit-print-color-adjust:exact;print-color-adjust:exact;"><th style="padding:8px 10px;width:42px;text-align:center;">ข้อ</th><th style="padding:8px 10px;text-align:left;">รายการประเมิน</th><th style="padding:8px 10px;width:58px;text-align:center;">ปฏิบัติ</th><th style="padding:8px 10px;width:62px;text-align:center;">ไม่ปฏิบัติ</th><th style="padding:8px 10px;width:42px;text-align:center;">NA</th><th style="padding:8px 10px;width:180px;text-align:right;">ร้อยละการปฏิบัติ</th></tr></thead>`;
               const barBar = (c) => `background:#285c6c;color:#fff;padding:12px 20px;border-radius:14px 14px 0 0;font-weight:800;font-size:15pt;display:flex;justify-content:space-between;align-items:center;-webkit-print-color-adjust:exact;print-color-adjust:exact;`;
               const blocks = [];
               itemSummary.forEach(t => {
                  const rows = [];
                  t.sections.forEach(sec => {
                     rows.push({ h: SECH, html: `<tr style="background:#f1f5f9;-webkit-print-color-adjust:exact;print-color-adjust:exact;"><td colspan="6" style="padding:8px 12px;font-weight:800;color:#285c6c;font-size:11pt;">${esc(sec.title)}</td></tr>` });
                     sec.items.forEach(it => {
                        const pct = it.percent, col = scoreHex(pct);
                        const bar = pct === null
                           ? `<div style="text-align:right;color:#94a3b8;font-weight:700;font-size:9pt;">NA ทั้งหมด</div>`
                           : `<div style="display:flex;align-items:center;gap:8px;justify-content:flex-end;"><div style="height:9px;border-radius:999px;background:#e5e7eb;overflow:hidden;width:108px;"><div style="width:${pct}%;height:100%;background:${col};border-radius:999px;-webkit-print-color-adjust:exact;print-color-adjust:exact;"></div></div><span style="font-weight:800;color:${col};width:54px;text-align:right;">${fmtPct(pct)}%</span></div>`;
                        rows.push({ h: ROWH, html: `<tr style="border-bottom:1px solid #f1f5f9;font-size:10pt;"><td style="padding:7px 10px;text-align:center;font-weight:700;color:#64748b;">${esc(it.id)}</td><td style="padding:7px 10px;color:#1e293b;overflow-wrap:anywhere;word-break:break-word;">${esc(it.text || ('ข้อ ' + it.id))}</td><td style="padding:7px 10px;text-align:center;font-weight:700;color:#15803d;">${it.done}</td><td style="padding:7px 10px;text-align:center;font-weight:700;color:#e11d48;">${it.notDone}</td><td style="padding:7px 10px;text-align:center;color:#94a3b8;">${it.na}</td><td style="padding:7px 10px;">${bar}</td></tr>` });
                     });
                  });
                  for (let i = 0; i < rows.length; i += CHUNK) {
                     const chunk = rows.slice(i, i + CHUNK);
                     const isFirst = i === 0, isLast = i + CHUNK >= rows.length;
                     const topBar = isFirst
                        ? `<div style="${barBar()}"><span>${esc(t.type)}</span><span style="font-size:11pt;font-weight:700;background:rgba(255,255,255,0.18);padding:4px 12px;border-radius:999px;">${t.count} ครั้ง</span></div>`
                        : `<div style="${barBar()}font-size:12pt;opacity:0.92;"><span>${esc(t.type)} (ต่อ)</span></div>`;
                     const h = 52 + 40 + chunk.reduce((a, r) => a + r.h, 0);
                     const radius = isLast ? '0 0 14px 14px' : '0';
                     blocks.push({ h, html: `<div style="margin-bottom:18px;">${topBar}<div style="border:2px solid #e5e7eb;border-top:none;border-radius:${radius};overflow:hidden;"><table style="width:100%;border-collapse:collapse;font-family:'Sarabun',sans-serif;color:#000;">${thead}<tbody>${chunk.map(r => r.html).join('')}</tbody></table></div></div>` });
                  }
               });
               const _rn = riskNoteHtml();
               if (_rn) blocks.push({ h: 150, html: _rn });
               const sigHtml = buildSignatureHtml(historySigners(summarySource));
               if (sigHtml) blocks.push({ h: 230, html: sigHtml });
               const html = buildChartPages("สรุปผลการประเมินรายข้อ มาตรฐาน IC", "โรงพยาบาลศรีสังวรสุโขทัย", blocks);
               setPdfPreviewState({ isOpen: true, htmlContent: html, filename: `สรุปรายข้อ_${new Date().getTime()}.pdf` });
               return;
            }

            const wsData = getHistoryExcelData();
            if (wsData.length === 0) return;
            const html = buildHTMLFromData(wsData, "ประวัติการบันทึกการประเมินมาตรฐาน IC", '', buildSignatureHtml(historySigners(filteredRecords)));
            setPdfPreviewState({ isOpen: true, htmlContent: html, filename: `ประวัติการประเมิน_${new Date().getTime()}.pdf` });
         };

         if (!isHistoryAuthenticated) {
            return (
              <div className="flex flex-col items-center justify-center w-full min-h-[70vh] px-4">
                 <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-200 w-full max-w-md">
                    <div className="flex justify-center mb-6">
                       <div className="bg-[#16bba6]/10 p-5 rounded-full text-[#16bba6] shadow-inner">
                          <User className="w-10 h-10" />
                       </div>
                    </div>
                    <h2 className="text-3xl font-black text-center text-[#32355c] mb-2">เข้าสู่ระบบ</h2>
                    <p className="text-center text-slate-500 mb-8 font-bold">เฉพาะเจ้าหน้าที่ ICN (จัดการประวัติ)</p>
                    <form onSubmit={handleLogin} className="space-y-5">
                       <div>
                          <label className="block text-sm font-bold text-[#285c6c] mb-2">ชื่อผู้ใช้งาน (Username)</label>
                          <input type="text" className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#16bba6] outline-none bg-gray-50 text-[#32355c] text-base font-bold" value={loginUser} onChange={(e) => setLoginUser(e.target.value)} placeholder="กรอกชื่อผู้ใช้งาน..." required />
                       </div>
                       <div>
                          <label className="block text-sm font-bold text-[#285c6c] mb-2">รหัสผ่าน (Password)</label>
                          <input type="password" className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#16bba6] outline-none bg-gray-50 text-[#32355c] text-base font-bold" value={loginPass} onChange={(e) => setLoginPass(e.target.value)} placeholder="กรอกรหัสผ่าน..." required />
                       </div>
                       {loginErr && <p className="text-rose-600 text-sm font-bold text-center bg-rose-50 py-3 rounded-lg border border-rose-200">{loginErr}</p>}
                       <button type="submit" className="w-full bg-[#238885] text-white font-black text-xl py-4 rounded-xl hover:bg-[#16bba6] transition-colors mt-4 shadow-lg">เข้าสู่ระบบ</button>
                    </form>
                 </div>
              </div>
            );
         }

         return (
           <div className="flex flex-col items-center w-full min-h-[80vh]">
              <div className="w-full max-w-7xl mt-6"><AdminTabs /></div>
              <div className="w-full max-w-7xl bg-white pb-10 px-4 py-8 rounded-3xl shadow-sm border border-gray-200">

                 <div className="bg-slate-50 p-6 rounded-2xl shadow-sm border border-gray-200 mb-10 print:hidden">
                    <div className="flex items-center gap-3 mb-5 text-slate-800 font-bold text-lg border-b pb-4"><FilterIcon className="w-6 h-6 text-[#16bba6]" /> ตัวกรองข้อมูลประวัติ</div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-5">
                        <div className="col-span-2 sm:col-span-2 lg:col-span-1"><label className="block text-[11px] font-bold text-slate-500 mb-2 uppercase tracking-wide">ชื่อแบบประเมิน</label><select className="w-full p-3 border-2 border-gray-200 rounded-xl text-base font-bold text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-white hover:bg-gray-50 transition-colors shadow-sm" value={filterType} onChange={(e) => setFilterType(e.target.value)}><option value="all">ทั้งหมด</option>{dynamicChecklists && Object.keys(dynamicChecklists).map((k, index) => <option key={k} value={k}>{index < 6 ? '👩‍⚕️' : '🏥'} {index + 1}. {k}</option>)}</select></div>
                        <div><label className="block text-[11px] font-bold text-slate-500 mb-2 uppercase tracking-wide">ปี (Year)</label><select className="w-full p-3 border-2 border-gray-200 rounded-xl text-base font-bold text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-white hover:bg-gray-50 transition-colors shadow-sm" value={filterYear} onChange={(e) => setFilterYear(e.target.value)}><option value="all">ทุกปี</option>{filterOptions.years.map(y => <option key={y} value={y}>{parseInt(y) + 543}</option>)}</select></div>
                        <div><label className="block text-[11px] font-bold text-slate-500 mb-2 uppercase tracking-wide">ตั้งแต่เดือน</label><select className="w-full p-3 border-2 border-gray-200 rounded-xl text-base font-bold text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-white hover:bg-gray-50 transition-colors shadow-sm" value={filterStartMonth} onChange={(e) => setFilterStartMonth(e.target.value)}><option value="all">ทุกเดือน</option><option value="1">มกราคม</option><option value="2">กุมภาพันธ์</option><option value="3">มีนาคม</option><option value="4">เมษายน</option><option value="5">พฤษภาคม</option><option value="6">มิถุนายน</option><option value="7">กรกฎาคม</option><option value="8">สิงหาคม</option><option value="9">กันยายน</option><option value="10">ตุลาคม</option><option value="11">พฤศจิกายน</option><option value="12">ธันวาคม</option></select></div>
                        <div><label className="block text-[11px] font-bold text-slate-500 mb-2 uppercase tracking-wide">ถึงเดือน</label><select className="w-full p-3 border-2 border-gray-200 rounded-xl text-base font-bold text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-white hover:bg-gray-50 transition-colors shadow-sm" value={filterEndMonth} onChange={(e) => setFilterEndMonth(e.target.value)}><option value="all">ทุกเดือน</option><option value="1">มกราคม</option><option value="2">กุมภาพันธ์</option><option value="3">มีนาคม</option><option value="4">เมษายน</option><option value="5">พฤษภาคม</option><option value="6">มิถุนายน</option><option value="7">กรกฎาคม</option><option value="8">สิงหาคม</option><option value="9">กันยายน</option><option value="10">ตุลาคม</option><option value="11">พฤศจิกายน</option><option value="12">ธันวาคม</option></select></div>
                        <div><label className="block text-[11px] font-bold text-slate-500 mb-2 uppercase tracking-wide">ประเภทหน่วยงาน</label><select className="w-full p-3 border-2 border-gray-200 rounded-xl text-base font-bold text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-white hover:bg-gray-50 transition-colors shadow-sm" value={filterDeptType} onChange={(e) => setFilterDeptType(e.target.value)}><option value="all">ทั้งหมด</option><option value="IPD">IPD</option><option value="OPD">OPD</option><option value="กลุ่มงานให้บริการผู้ป่วย">กลุ่มงานให้บริการฯ</option></select></div>
                        <div><label className="block text-[11px] font-bold text-slate-500 mb-2 uppercase tracking-wide">หน่วยงาน</label><select className="w-full p-3 border-2 border-gray-200 rounded-xl text-base font-bold text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-white hover:bg-gray-50 transition-colors shadow-sm" value={filterDept} onChange={(e) => setFilterDept(e.target.value)}><option value="all">ทุกหน่วยงาน</option>{filterOptions.depts.map(d => <option key={d} value={d}>{d}</option>)}</select></div>
                        <div><label className="block text-[11px] font-bold text-slate-500 mb-2 uppercase tracking-wide">ตำแหน่ง</label><select className="w-full p-3 border-2 border-gray-200 rounded-xl text-base font-bold text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-white hover:bg-gray-50 transition-colors shadow-sm" value={filterRole} onChange={(e) => setFilterRole(e.target.value)}><option value="all">ทุกตำแหน่ง</option>{filterOptions.roles && filterOptions.roles.map(role => <option key={role} value={role}>{role}</option>)}</select></div>
                        <div><label className="block text-[11px] font-bold text-slate-500 mb-2 uppercase tracking-wide">ผู้ประเมิน</label><select className="w-full p-3 border-2 border-gray-200 rounded-xl text-base font-bold text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-white hover:bg-gray-50 transition-colors shadow-sm" value={filterAssessor} onChange={(e) => setFilterAssessor(e.target.value)}><option value="all">ทุกคน</option>{filterOptions.assessors && filterOptions.assessors.map(a => <option key={a} value={a}>{a}</option>)}</select></div>
                    </div>
                    <div className="mt-6 flex justify-between items-center border-t border-gray-200 pt-4">
                        <span className="text-sm font-bold text-slate-600 bg-white px-4 py-2 rounded-xl border border-gray-300">พบข้อมูลทั้งหมด {filteredRecords.length} รายการ</span>
                        <button onClick={() => { setFilterYear("all"); setFilterStartMonth("all"); setFilterEndMonth("all"); setFilterType("all"); setFilterDeptType("all"); setFilterDept("all"); setFilterRole("all"); setFilterAssessor("all"); }} className="text-sm font-bold text-[#f1a164] hover:text-white hover:bg-[#f1a164] px-6 py-2.5 rounded-xl transition-colors border-2 border-[#f1a164]/50">ล้างตัวกรองทั้งหมด</button>
                    </div>
                 </div>

                 <div id="history-report-content" className="bg-white rounded-3xl shadow-sm border-2 border-gray-200 p-8 print:border-none print:shadow-none">
                    <div className="flex flex-col md:flex-row justify-between md:items-center gap-5 mb-8">
                       <h2 className="text-3xl font-black text-[#32355c] flex items-center gap-3"><Clock className="w-8 h-8 text-[#285c6c] print:hidden"/> ประวัติการบันทึกการประเมิน</h2>
                       <div className="flex gap-3 self-start md:self-auto flex-wrap print:hidden">
                           <button onClick={handleExportHistoryExcel} className="text-white bg-[#8ab278] hover:bg-[#729c60] px-5 py-3 rounded-xl text-base flex items-center justify-center gap-2 transition-colors font-bold shadow-md"><Download className="w-5 h-5"/> Export Excel</button>
                           <button onClick={handleGenerateHistoryPDF} disabled={isGeneratingPDF} className={`flex items-center justify-center gap-2 px-8 py-3.5 text-white rounded-xl font-black text-lg shadow-lg transition-all hover:shadow-xl hover:brightness-110 ${isGeneratingPDF ? 'bg-slate-400 cursor-not-allowed' : 'bg-gradient-to-r from-[#16bba6] via-[#238885] to-[#285c6c]'}`}><Loader2 className={`w-6 h-6 animate-spin ${!isGeneratingPDF && 'hidden'}`}/><FileText className={`w-6 h-6 ${isGeneratingPDF && 'hidden'}`}/> พรีวิว &amp; บันทึก (PDF / JPG / พิมพ์)</button>
                           <button onClick={() => handleFetchBackup(false, false)} disabled={isFetchingBackup} className={`text-white bg-[#238885] hover:bg-[#16bba6] px-5 py-3 rounded-xl text-base flex items-center justify-center gap-2 transition-colors font-bold shadow-md ${isFetchingBackup ? 'opacity-50 cursor-not-allowed' : ''}`}><Loader2 className={`w-5 h-5 animate-spin ${!isFetchingBackup && 'hidden'}`}/><CloudDownload className={`w-5 h-5 ${isFetchingBackup && 'hidden'}`}/> {isFetchingBackup ? 'กำลังดึงข้อมูล...' : 'ดึงข้อมูลจาก Cloud'}</button>
                           <button onClick={handleDeleteAllRecords} className="text-rose-600 bg-rose-50 hover:bg-rose-600 hover:text-white px-5 py-3 rounded-xl text-base flex items-center justify-center gap-2 transition-colors border-2 border-rose-200 font-bold shadow-sm"><Trash2 className="w-5 h-5"/> ล้างประวัติทั้งหมด</button>
                           <button onClick={() => setIsHistoryAuthenticated(false)} className="text-gray-600 hover:bg-gray-100 px-5 py-3 rounded-xl text-base flex items-center justify-center gap-2 transition-colors border-2 border-gray-300 font-bold shadow-sm"><LogOut className="w-5 h-5"/> ออกจากระบบ</button>
                       </div>
                    </div>

                    {/* เมนูย่อยในหน้าประวัติ: รายการบันทึก / สรุปภาพรวม + กราฟ (คลิกเข้าไปดู เพื่อไม่ให้หน้ายาว) */}
                    <div className="flex flex-wrap gap-2 mb-6 print:hidden">
                       <button onClick={() => setHistoryTab('records')} className={`px-6 py-3 rounded-xl font-bold text-base flex items-center gap-2 transition-all ${historyTab === 'records' ? 'bg-[#285c6c] text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}><Clock className="w-5 h-5" /> รายการบันทึก <span className={`text-xs px-2 py-0.5 rounded-full ${historyTab === 'records' ? 'bg-white/20' : 'bg-slate-200'}`}>{filteredRecords.length}</span></button>
                       <button onClick={() => setHistoryTab('summary')} className={`px-6 py-3 rounded-xl font-bold text-base flex items-center gap-2 transition-all ${historyTab === 'summary' ? 'bg-[#285c6c] text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}><PieChart className="w-5 h-5" /> สรุปภาพรวม (ประเมินตนเอง)</button>
                       <button onClick={() => setHistoryTab('summaryICN')} className={`px-6 py-3 rounded-xl font-bold text-base flex items-center gap-2 transition-all ${historyTab === 'summaryICN' ? 'bg-[#285c6c] text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}><Building2 className="w-5 h-5" /> สรุปภาพรวม ICN</button>
                       <button onClick={() => setHistoryTab('items')} className={`px-6 py-3 rounded-xl font-bold text-base flex items-center gap-2 transition-all ${historyTab === 'items' ? 'bg-[#285c6c] text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}><FileText className="w-5 h-5" /> สรุปรายข้อ</button>
                    </div>

                    <div className="hidden print:block mb-6 text-base text-gray-600 font-bold">ข้อมูลอัปเดต ณ วันที่ {new Date().toLocaleString('th-TH')} น.</div>

                    {historyTab !== 'records' && appSettings.riskAvgEnabled && (
                       <div className="bg-amber-50 border-2 border-amber-300 text-amber-900 rounded-2xl px-5 py-3 mb-6 font-bold text-sm md:text-base flex items-center gap-3">
                          <Settings className="w-5 h-5 shrink-0 text-amber-600" />
                          <span>สรุป/กราฟนี้คิด <u>เฉพาะหน่วยเสี่ยงที่กำหนดไว้ในแต่ละแบบประเมิน</u> (ให้ตรงกับแดชบอร์ด) — ดูข้อมูลครบทุกหน่วยได้ที่แท็บ "รายการบันทึก" หรือปิดโหมดหน่วยเสี่ยงที่เมนู "ตั้งค่า"</span>
                       </div>
                    )}

                    {historyTab === 'records' && (
                    <div className="overflow-x-auto rounded-xl border border-gray-200">
                       <table className="w-full text-left border-collapse min-w-[800px]">
                          <thead>
                             <tr className="bg-slate-100 text-slate-800 text-base border-b-2 border-gray-300 print:bg-gray-200 print:text-black">
                                <th className="p-4 border-b font-bold">วัน/เวลาที่บันทึก</th><th className="p-4 border-b font-bold">แบบประเมิน</th><th className="p-4 border-b font-bold">ประเภท</th><th className="p-4 border-b font-bold">หน่วยงาน</th><th className="p-4 border-b font-bold">ผู้ประเมิน</th><th className="p-4 border-b font-bold text-center">จำนวน (คน/เหตุการณ์)</th><th className="p-4 border-b font-bold text-right">ร้อยละเฉลี่ย</th><th className="p-4 border-b font-bold text-center print:hidden">จัดการ</th>
                             </tr>
                          </thead>
                          <tbody>
                             {filteredRecords.length === 0 ? (
                                <tr><td colSpan="8" className="p-12 text-center text-slate-500 font-medium text-lg border-b border-gray-200">ไม่พบข้อมูลประวัติตามเงื่อนไขที่เลือก</td></tr>
                             ) : (
                                filteredRecords.slice().reverse().map(r => {
                                   const dateObj = new Date(r.id); const dateStr = isNaN(dateObj.getTime()) ? '-' : dateObj.toLocaleString('th-TH');
                                   return (
                                   <tr key={r.id} className="border-b border-gray-100 hover:bg-slate-50 transition-colors text-base print:text-black print:border-gray-300">
                                      <td className="p-4 font-medium text-slate-700 print:text-black">{dateStr}</td>
                                      <td className="p-4 font-black text-[#285c6c] print:text-black">{r.assessmentType || '-'}</td>
                                      <td className="p-4 font-bold text-slate-600">{r.deptType || '-'}</td>
                                      <td className="p-4 font-black text-slate-800 print:text-black">{r.department || '-'}</td>
                                      <td className="p-4 font-medium text-slate-700 print:text-black">{r.assessorName || '-'}</td>
                                      <td className="p-4 font-black text-center text-[#238885] print:text-black">{r.numPeople || '-'}</td>
                                      <td className="p-4 font-black text-[#16bba6] text-right text-xl print:text-black">{fmtPct(r.overallSummaryData?.grandSummary?.percentage || '0')}%</td>
                                      <td className="p-4 text-center print:hidden"><div className="flex items-center justify-center gap-1"><button onClick={() => openEditRecord(r)} className="text-[#238885] hover:bg-[#16bba6]/10 p-2.5 rounded-xl transition-colors" title="แก้ไขข้อมูลนี้"><Edit className="w-5 h-5 inline" /></button><button onClick={() => handleDeleteRecord(r)} className="text-rose-500 hover:bg-rose-100 p-2.5 rounded-xl transition-colors" title="ลบข้อมูลนี้"><Trash2 className="w-5 h-5 inline" /></button></div></td>
                                   </tr>
                                )})
                             )}
                          </tbody>
                       </table>
                    </div>
                    )}

                    {historyTab === 'items' && (
                       itemSummary.length === 0 ? (
                          <div className="text-center py-16 text-slate-400 font-medium text-lg">ยังไม่มีข้อมูลสำหรับสรุปรายข้อ (ปรับตัวกรอง หรือดึงข้อมูลจาก Cloud)</div>
                       ) : (
                          <div className="space-y-8">
                             <p className="text-sm text-slate-500 font-medium -mt-2 print:hidden">ร้อยละการปฏิบัติของแต่ละข้อ = ปฏิบัติ ÷ (ปฏิบัติ + ไม่ปฏิบัติ) โดยไม่นับ NA — รวมจากทุกรายการที่กรองอยู่</p>
                             {itemSummary.map(t => (
                                <div key={t.type} className="rounded-2xl border-2 border-gray-200 overflow-hidden pdf-no-break break-inside-avoid">
                                   <div className="bg-[#285c6c] text-white px-5 py-3 font-black text-lg flex items-center justify-between print:bg-[#285c6c] print:text-white">
                                      <span>{t.type}</span>
                                      <span className="text-sm font-bold bg-white/15 px-3 py-1 rounded-full">{t.count} ครั้ง</span>
                                   </div>
                                   <div className="overflow-x-auto">
                                      <table className="w-full text-left border-collapse min-w-[640px]">
                                         <thead>
                                            <tr className="bg-slate-100 text-slate-700 text-sm border-b-2 border-gray-300 print:bg-gray-200 print:text-black">
                                               <th className="p-3 font-bold w-14 text-center">ข้อ</th>
                                               <th className="p-3 font-bold">รายการประเมิน</th>
                                               <th className="p-3 font-bold text-center w-20">ปฏิบัติ</th>
                                               <th className="p-3 font-bold text-center w-20">ไม่ปฏิบัติ</th>
                                               <th className="p-3 font-bold text-center w-14">NA</th>
                                               <th className="p-3 font-bold text-right w-44">ร้อยละการปฏิบัติ</th>
                                            </tr>
                                         </thead>
                                         <tbody>
                                            {t.sections.flatMap(sec => [
                                               <tr key={'h-' + sec.id} className="bg-slate-50"><td colSpan="6" className="px-3 py-2 font-black text-[#285c6c] text-sm print:text-black">{sec.title}</td></tr>,
                                               ...sec.items.map(it => (
                                                  <tr key={sec.id + '-' + it.id} className="border-b border-gray-100 text-sm hover:bg-slate-50 print:text-black">
                                                     <td className="p-3 text-center font-bold text-slate-500">{it.id}</td>
                                                     <td className="p-3 text-slate-800 print:text-black">{it.text || ('ข้อ ' + it.id)}</td>
                                                     <td className="p-3 text-center font-bold text-green-700">{it.done}</td>
                                                     <td className="p-3 text-center font-bold text-rose-600">{it.notDone}</td>
                                                     <td className="p-3 text-center text-slate-400">{it.na}</td>
                                                     <td className="p-3">
                                                        {it.percent === null ? (
                                                           <div className="text-right text-slate-400 font-bold text-xs">NA ทั้งหมด</div>
                                                        ) : (
                                                           <div className="flex items-center gap-2 justify-end">
                                                              <div className="h-2.5 rounded-full bg-gray-200 overflow-hidden flex-1 max-w-[120px] print:border print:border-gray-300"><div style={{ width: it.percent + '%', background: scoreHex(it.percent) }} className="h-full rounded-full"></div></div>
                                                              <span className="font-black w-16 text-right" style={{ color: scoreHex(it.percent) }}>{fmtPct(it.percent)}%</span>
                                                           </div>
                                                        )}
                                                     </td>
                                                  </tr>
                                               ))
                                            ])}
                                         </tbody>
                                      </table>
                                   </div>
                                </div>
                             ))}
                          </div>
                       )
                    )}

                    {(historyTab === 'summary' || historyTab === 'summaryICN') && (!summaryStats || summaryStats.totalRecords === 0) && (
                       <div className="mb-6 rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50 text-amber-700 px-5 py-4 font-bold text-center print:hidden">ยังไม่มีข้อมูลสำหรับ{historyTab === 'summaryICN' ? 'สรุปภาพรวม ICN' : 'สรุปภาพรวม (ประเมินตนเอง)'} ตามตัวกรองนี้ — การ์ดด้านล่างยังกดปุ่มพรีวิว/บันทึกได้ (ปรับตัวกรอง หรือดึงข้อมูลจาก Cloud เพื่อให้มีค่า)</div>
                    )}

                    {(historyTab === 'summary' || historyTab === 'summaryICN') && (
                        <div className="mt-2 pdf-no-break break-inside-avoid">
                            <div className="bg-[#314566] text-white px-8 py-5 rounded-3xl shadow-md mb-8 flex items-center gap-4 print:bg-transparent print:text-black print:border-none print:px-0 print:py-0 print:shadow-none">
                                <PieChart className="w-9 h-9 text-[#16bba6] print:hidden"/> <h3 className="text-2xl font-black m-0 flex-1">สรุปภาพรวมโรงพยาบาล — {historyTab === 'summaryICN' ? 'การนิเทศโดย ICN' : 'การประเมินตนเอง'} <span className="text-base font-bold text-white/70">(อ้างอิงจากข้อมูลที่กรอง)</span></h3>
                                {cardSaveBtn(`<div style="text-align:center; margin-bottom:14px;"><div style="font-size:17pt; font-weight:900; color:#32355c;">สรุปภาพรวมโรงพยาบาล</div><div style="font-size:12pt; color:#64748b; margin-top:2px;">${historyTab === 'summaryICN' ? 'การนิเทศโดย ICN' : 'การประเมินตนเอง'}</div></div>` + overviewCardsHTML(summaryView), `สรุปภาพรวม_การ์ดสรุป_${_ts()}.pdf`)}
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
                                <div className="bg-white rounded-3xl p-8 border-2 border-gray-200 flex flex-col items-center justify-center shadow-sm">
                                    <span className="text-slate-500 font-bold mb-3 text-sm text-center uppercase tracking-wide">จำนวนการประเมินทั้งหมด</span>
                                    <span className="text-6xl font-black text-[#32355c]">{summaryView.totalRecords} <span className="text-2xl font-bold text-slate-400">ครั้ง</span></span>
                                </div>
                                <div className="bg-white rounded-3xl p-8 border-2 border-gray-200 flex flex-col items-center justify-center shadow-sm">
                                    <span className="text-slate-500 font-bold mb-3 text-sm text-center uppercase tracking-wide">จำนวนผู้รับการประเมินรวม</span>
                                    <span className="text-6xl font-black text-[#32355c]">{summaryView.totalPeople} <span className="text-2xl font-bold text-slate-400">คน/เหตุการณ์</span></span>
                                </div>
                                <div className="bg-[#16bba6]/10 rounded-3xl p-8 border-2 border-[#16bba6]/30 flex flex-col items-center justify-center shadow-sm print:bg-white print:border-gray-300">
                                    <span className="text-[#0d7a6c] font-bold mb-3 text-sm text-center uppercase tracking-wide print:text-gray-600">คะแนนเฉลี่ยรวมทุกประเภท</span>
                                    <div className="flex items-baseline gap-2"><span className="text-6xl font-black text-[#238885] print:text-black">{fmtPct(summaryView.overallAvg)}%</span></div>
                                    <div className="w-full bg-white rounded-full h-3 mt-5 max-w-[180px] print:hidden"><div className="bg-[#238885] h-3 rounded-full" style={{width: `${fmtPct(summaryView.overallAvg)}%`}}></div></div>
                                </div>
                            </div>

                            {/* กราฟภาพรวม (SVG/CSS ล้วน — ขยับตามตัวกรอง + พิมพ์ได้) */}
                            <div className="mb-10">
                               <div className="flex items-center gap-3 mb-6 text-[#32355c]">
                                  <Activity className="w-7 h-7 text-[#285c6c] print:hidden" />
                                  <h3 className="text-xl font-black m-0">กราฟภาพรวมการนิเทศ</h3>
                               </div>
                               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                                  <ChartCard title="ร้อยละเฉลี่ยการปฏิบัติ แยกตามประเภทหน่วยงาน" subtitle="IPD / OPD / กลุ่มงานให้บริการผู้ป่วย" action={cardSaveBtn(barCardHtml('ร้อยละเฉลี่ยการปฏิบัติ แยกตามประเภทหน่วยงาน', 'IPD / OPD / กลุ่มงานให้บริการผู้ป่วย', chartData.byDeptType), `การ์ด_แยกตามประเภทหน่วยงาน_${_ts()}.pdf`)}>
                                     <VBarChart data={chartData.byDeptType} /><ChartLegend />
                                  </ChartCard>
                                  <ChartCard title="ร้อยละเฉลี่ยการปฏิบัติ แยกตามแบบประเมิน" subtitle="เรียงจากมากไปน้อย" action={cardSaveBtn(barCardHtml('ร้อยละเฉลี่ยการปฏิบัติ แยกตามแบบประเมิน', 'เรียงจากมากไปน้อย', chartData.byType), `การ์ด_แยกตามแบบประเมิน_${_ts()}.pdf`)}>
                                     <VBarChart data={chartData.byType} /><ChartLegend />
                                  </ChartCard>
                               </div>
                               <ChartCard title="แนวโน้มร้อยละเฉลี่ยรายเดือน" subtitle="พัฒนาการการปฏิบัติตามช่วงเวลา" action={cardSaveBtn(lineCardHtml('แนวโน้มร้อยละเฉลี่ยรายเดือน', 'พัฒนาการการปฏิบัติตามช่วงเวลา', chartData.byMonth), `การ์ด_แนวโน้มรายเดือน_${_ts()}.pdf`)}>
                                  <LineChart data={chartData.byMonth} />
                               </ChartCard>
                            </div>

                            <div className="bg-white rounded-3xl shadow-sm border-2 border-gray-200 overflow-hidden mb-10">
                                <div className="bg-slate-100 px-8 py-6 border-b-2 border-gray-200 font-black text-[#32355c] text-xl flex items-center gap-3 print:bg-gray-100 print:text-black"><Activity className="w-7 h-7 text-[#285c6c] print:hidden"/> <span className="flex-1">คะแนนเฉลี่ยแยกตามประเภทแบบประเมิน</span>{cardSaveBtn(barCardHtml('คะแนนเฉลี่ยแยกตามประเภทแบบประเมิน', '', summaryView.typeAverages.map(s => ({ label: s.type, value: s.avg, count: s.count, people: s.peopleCount }))), `การ์ด_แยกตามประเภทแบบประเมิน_${_ts()}.pdf`)}</div>
                                <div className="p-6">
                                    <VBarChart data={summaryView.typeAverages.map(s => ({ label: s.type, value: s.avg, count: s.count, people: s.peopleCount }))} /><ChartLegend />
                                </div>
                            </div>

                            {summaryView.bundleAveragesByType && Object.keys(summaryView.bundleAveragesByType).map(type => {
                                const aggBundles = summaryView.bundleAveragesByType[type];
                                if (!aggBundles || Object.keys(aggBundles).length === 0) return null;
                                const { mapping: mappingToUse, keys: keysToUse } = getBundleMappingForType(type);
                                const checklist = dynamicChecklists ? (dynamicChecklists[type] || []) : [];
                                const actualItemCount = getActualBundleItemsCount(mappingToUse, checklist);
                                return (
                                    <section key={`history-bundle-${type}`} className="bg-white rounded-3xl shadow-sm border-2 border-gray-200 p-8 mt-10 pdf-no-break print:shadow-none print:border-gray-400">
                                        <h2 className="text-2xl md:text-3xl font-black text-[#285c6c] mb-6 flex items-center gap-3 border-b-2 border-gray-100 pb-4 print:text-black"><Activity className="w-9 h-9 text-[#16bba6]" /> <span className="flex-1">ภาพรวมการปฏิบัติตาม Bundle - {type}</span>{cardSaveBtn(bundleSectionHtml(type, keysToUse, mappingToUse, aggBundles, actualItemCount), `การ์ด_Bundle_${type}_${_ts()}.pdf`)}</h2>
                                        <div className="flex flex-wrap justify-center gap-4">
                                        {keysToUse.map(key => (
                                           <BundleCard key={key} bundleKey={key} data={aggBundles[key]} config={mappingToUse[key]} />
                                        ))}
                                        </div>
                                        <div className="mt-8 bg-slate-50 rounded-2xl p-6 border-2 border-gray-200 flex justify-between items-center shadow-inner print:bg-white print:border-gray-300">
                                        <div><span className="block font-black text-slate-800 text-lg md:text-2xl">คะแนน Bundle เฉลี่ยภาพรวม ({type}) <span className="text-base font-bold text-slate-500 ml-2">(รวม {actualItemCount} ข้อ)</span></span><span className="block text-base font-bold text-[#c2651b] mt-2">ร้อยละของส่วนที่เหลือ: {100 - (parseInt(aggBundles.OVERALL?.percent) || 0)}%</span></div>
                                        <span className="text-6xl font-black text-[#238885]">{fmtPct(aggBundles.OVERALL?.percent || 0)}%</span>
                                        </div>
                                    </section>
                                );
                            })}

                            {summaryView.deptTypeAveragesByType && Object.keys(summaryView.deptTypeAveragesByType).map(type => (
                            <div key={`deptType-${type}`} className="bg-white rounded-3xl shadow-sm border-2 border-gray-200 overflow-hidden mt-10 print:border-gray-400">
                                <div className="bg-slate-100 px-8 py-6 border-b-2 border-gray-200 font-black text-[#32355c] text-xl flex items-center gap-3 print:bg-gray-100 print:text-black"><Building2 className="w-7 h-7 text-[#285c6c] print:hidden"/> <span className="flex-1">คะแนนเฉลี่ยแยกตามประเภทหน่วยงาน - {type}</span>{cardSaveBtn(barCardHtml(`คะแนนเฉลี่ยแยกตามประเภทหน่วยงาน - ${type}`, '', summaryView.deptTypeAveragesByType[type].map(s => ({ label: s.deptType, value: s.avg, count: s.count, people: s.peopleCount }))), `การ์ด_ประเภทหน่วยงาน_${type}_${_ts()}.pdf`)}</div>
                                <div className="p-6">
                                    <VBarChart data={summaryView.deptTypeAveragesByType[type].map(s => ({ label: s.deptType, value: s.avg, count: s.count, people: s.peopleCount }))} /><ChartLegend />
                                </div>
                            </div>
                            ))}

                            {summaryView.deptAveragesByType && Object.keys(summaryView.deptAveragesByType).map(type => (
                            <div key={type} className="bg-white rounded-3xl shadow-sm border-2 border-gray-200 overflow-hidden mt-10 print:border-gray-400">
                                <div className="bg-slate-100 px-8 py-6 border-b-2 border-gray-200 font-black text-[#32355c] text-xl flex items-center gap-3 print:bg-gray-100 print:text-black"><Building2 className="w-7 h-7 text-[#285c6c] print:hidden"/> <span className="flex-1">คะแนนเฉลี่ยแยกตามหน่วยงาน - {type}</span>{cardSaveBtn(barCardHtml(`คะแนนเฉลี่ยแยกตามหน่วยงาน - ${type}`, '', summaryView.deptAveragesByType[type].map(s => ({ label: s.department, value: s.avg, count: s.count, people: s.peopleCount }))), `การ์ด_หน่วยงาน_${type}_${_ts()}.pdf`)}</div>
                                <div className="p-6">
                                    <VBarChart data={summaryView.deptAveragesByType[type].map(s => ({ label: s.department, value: s.avg, count: s.count, people: s.peopleCount }))} /><ChartLegend />
                                </div>
                            </div>
                            ))}
                        </div>
                    )}
                    <div className="mt-8 pt-6 border-t-2 border-gray-100 flex justify-center print:hidden">
                       <button onClick={handleGenerateHistoryPDF} disabled={isGeneratingPDF} className={`flex items-center justify-center gap-2 px-8 py-3.5 text-white rounded-xl font-black text-lg shadow-lg transition-all hover:shadow-xl hover:brightness-110 ${isGeneratingPDF ? 'bg-slate-400 cursor-not-allowed' : 'bg-gradient-to-r from-[#16bba6] via-[#238885] to-[#285c6c]'}`}><FileText className="w-6 h-6" /> พรีวิว &amp; บันทึก (PDF / JPG / พิมพ์)</button>
                    </div>
                 </div>
              </div>
           </div>
         );
      }

      // --- หน้าจอ Loading ระหว่างดึงข้อมูลจาก Google Sheet ---
      if (isLoadingChecklists) {
         return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 text-[#32355c]">
               <Loader2 className="w-16 h-16 animate-spin text-[#16bba6] mb-4" />
               <h2 className="text-2xl font-black">กำลังโหลดข้อมูลแบบประเมิน...</h2>
               <p className="text-slate-500 mt-2 font-medium">กรุณารอสักครู่ กำลังเชื่อมต่อกับ Google Sheet</p>
            </div>
         );
      }

      return (
        <div className="min-h-screen bg-slate-50 text-[#32355c] pb-24 lg:pb-8 text-lg">
           <CustomPopup {...popupConfig} onClose={closePopup} />
           
           {/* PDF Preview Modal */}
           {pdfPreviewState.isOpen && (
              <div className="fixed inset-0 z-[10000] flex flex-col bg-slate-900/90 backdrop-blur-sm p-4 sm:p-8">
                 <div className="flex justify-between items-center bg-white p-4 rounded-t-2xl max-w-5xl mx-auto w-full shadow-lg shrink-0">
                    <h3 className="text-lg md:text-xl font-black text-[#32355c] flex items-center gap-2 shrink-0"><FileText className="w-6 h-6 text-[#16bba6]"/> <span className="hidden sm:inline">พรีวิวเอกสาร</span> <span className="sm:hidden">พรีวิว</span></h3>
                    <div className="flex gap-2 flex-wrap justify-end">
                       <button onClick={() => setPdfPreviewState(prev => ({...prev, isOpen: false}))} disabled={isGeneratingPDF} className="px-4 py-2.5 rounded-xl font-bold text-slate-600 bg-gray-100 hover:bg-gray-200 transition-colors disabled:opacity-50">ยกเลิก</button>
                       <button onClick={triggerPrintFromPreview} disabled={isGeneratingPDF} className="px-4 py-2.5 rounded-xl font-bold text-white bg-gradient-to-r from-[#32355c] to-[#285c6c] hover:brightness-110 transition-all shadow-md flex items-center gap-2 disabled:opacity-50"><Printer className="w-5 h-5"/> <span className="hidden sm:inline">สั่งพิมพ์</span><span className="sm:hidden">พิมพ์</span></button>
                       <button onClick={triggerJPGDownloadFromPreview} disabled={isGeneratingPDF} className="px-4 py-2.5 rounded-xl font-bold text-white bg-gradient-to-r from-[#16bba6] to-[#238885] hover:brightness-110 transition-all shadow-md flex items-center gap-2 disabled:opacity-50">{isGeneratingPDF ? <Loader2 className="w-5 h-5 animate-spin"/> : <Download className="w-5 h-5"/>} JPG</button>
                       <button onClick={() => triggerPDFDownloadFromPreview()} disabled={isGeneratingPDF} className="px-4 py-2.5 rounded-xl font-bold text-white bg-gradient-to-r from-[#f1a164] to-[#de8f55] hover:brightness-110 transition-all shadow-md flex items-center gap-2 disabled:opacity-50">
                          {isGeneratingPDF ? <Loader2 className="w-5 h-5 animate-spin"/> : <Download className="w-5 h-5"/>}
                          {isGeneratingPDF ? 'กำลังสร้าง...' : 'PDF'}
                       </button>
                    </div>
                 </div>
                 <div className="flex-1 w-full max-w-5xl mx-auto bg-slate-800 rounded-b-2xl p-0 flex justify-center shadow-inner overflow-auto">
                    <div id="pdf-preview-content" className="w-full" style={{ fontFamily: "'Sarabun', sans-serif" }}>
                        <div dangerouslySetInnerHTML={{ __html: pdfPreviewState.htmlContent }} />
                    </div>
                 </div>
              </div>
           )}

           {/* Modal แก้ไขข้อมูลการประเมิน (แอดมิน) */}
           {editRecord && editForm && (
              <div className="fixed inset-0 z-[10001] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 print:hidden" onClick={closeEditRecord}>
                 <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden" onClick={(e) => e.stopPropagation()}>
                    <div className="bg-[#285c6c] text-white px-6 py-5 flex items-center gap-3 font-bold text-xl shrink-0"><Edit className="w-6 h-6" /> แก้ไขข้อมูลการประเมิน</div>
                    <div className="p-6 overflow-y-auto">
                       <div className="text-sm text-slate-500 font-medium mb-4 bg-slate-50 rounded-xl px-4 py-3 border border-gray-200">บันทึกเมื่อ: {editRecord.timestampStr || new Date(editRecord.id).toLocaleString('th-TH')} · ร้อยละเฉลี่ยปัจจุบัน: <b className="text-[#238885] text-base">{fmtPct(editLivePercent != null ? editLivePercent : (editRecord.overallSummaryData?.grandSummary?.percentage || 0))}%</b></div>
                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                             <label className="block text-sm font-bold text-[#285c6c] mb-2">แบบประเมิน</label>
                             <select value={editForm.assessmentType} onChange={(e) => setEditForm(f => ({ ...f, assessmentType: e.target.value }))} className="w-full p-3 border-2 border-gray-200 rounded-xl text-base font-bold text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-gray-50">
                                {editForm.assessmentType && !(dynamicChecklists && dynamicChecklists[editForm.assessmentType]) && <option value={editForm.assessmentType}>{editForm.assessmentType}</option>}
                                {dynamicChecklists && Object.keys(dynamicChecklists).map(k => <option key={k} value={k}>{k}</option>)}
                             </select>
                          </div>
                          <div>
                             <label className="block text-sm font-bold text-[#285c6c] mb-2">ประเภทหน่วยงาน</label>
                             <select value={editForm.deptType} onChange={(e) => setEditForm(f => ({ ...f, deptType: e.target.value }))} className="w-full p-3 border-2 border-gray-200 rounded-xl text-base font-bold text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-gray-50">
                                {editForm.deptType && !['IPD', 'OPD', 'กลุ่มงานให้บริการผู้ป่วย'].includes(editForm.deptType) && <option value={editForm.deptType}>{editForm.deptType}</option>}
                                <option value="IPD">IPD</option><option value="OPD">OPD</option><option value="กลุ่มงานให้บริการผู้ป่วย">กลุ่มงานให้บริการผู้ป่วย</option>
                             </select>
                          </div>
                          <div>
                             <label className="block text-sm font-bold text-[#285c6c] mb-2">หน่วยงานที่รับการประเมิน <span className="text-rose-500">*</span></label>
                             <input type="text" value={editForm.department} onChange={(e) => setEditForm(f => ({ ...f, department: e.target.value }))} className="w-full p-3 border-2 border-gray-200 rounded-xl text-base font-bold text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-gray-50" />
                          </div>
                          <div>
                             <label className="block text-sm font-bold text-[#285c6c] mb-2">ตำแหน่งผู้รับการประเมิน</label>
                             <input type="text" value={editForm.evaluateeRole} onChange={(e) => setEditForm(f => ({ ...f, evaluateeRole: e.target.value }))} className="w-full p-3 border-2 border-gray-200 rounded-xl text-base font-bold text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-gray-50" />
                          </div>
                          <div>
                             <label className="block text-sm font-bold text-[#285c6c] mb-2">ผู้ประเมิน</label>
                             <input type="text" value={editForm.assessorName} onChange={(e) => setEditForm(f => ({ ...f, assessorName: e.target.value }))} className="w-full p-3 border-2 border-gray-200 rounded-xl text-base font-bold text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-gray-50" />
                          </div>
                          <div>
                             <label className="block text-sm font-bold text-[#285c6c] mb-2">จำนวน (คน/เหตุการณ์)</label>
                             <input type="number" min="1" value={editForm.numPeople} onChange={(e) => setEditForm(f => ({ ...f, numPeople: e.target.value }))} className="w-full p-3 border-2 border-gray-200 rounded-xl text-base font-bold text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-gray-50" />
                          </div>
                          <div className="sm:col-span-2">
                             <label className="block text-sm font-bold text-[#285c6c] mb-2">ข้อชื่นชม</label>
                             <textarea value={editForm.commendation} onChange={(e) => setEditForm(f => ({ ...f, commendation: e.target.value }))} rows="2" className="w-full p-3 border-2 border-gray-200 rounded-xl text-base text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-gray-50 resize-y" />
                          </div>
                          <div className="sm:col-span-2">
                             <label className="block text-sm font-bold text-[#285c6c] mb-2">ข้อเสนอแนะ</label>
                             <textarea value={editForm.suggestion} onChange={(e) => setEditForm(f => ({ ...f, suggestion: e.target.value }))} rows="2" className="w-full p-3 border-2 border-gray-200 rounded-xl text-base text-[#32355c] outline-none focus:ring-2 focus:ring-[#16bba6] bg-gray-50 resize-y" />
                          </div>
                       </div>

                       {/* แก้ไขคะแนน/ผลรายข้อ */}
                       {editForm.sections && editForm.sections.length > 0 && (
                          <div className="mt-6 border-t-2 border-gray-100 pt-5">
                             <button type="button" onClick={() => setShowItemEditor(v => !v)} className="flex items-center justify-between w-full text-left font-black text-[#285c6c] text-lg">
                                <span className="flex items-center gap-2"><Edit className="w-5 h-5" /> แก้ไขคะแนน / ผลรายข้อ</span>
                                <ChevronDown className={`w-6 h-6 transition-transform ${showItemEditor ? 'rotate-180' : ''}`} />
                             </button>
                             <p className="text-xs text-slate-400 font-medium mt-1 mb-3">{(parseInt(editForm.numPeople) || 1) <= 1 ? 'กดเลือก ปฏิบัติ / ไม่ปฏิบัติ / NA ของแต่ละข้อ' : 'กรอกจำนวนคน ปฏิบัติ / ไม่ปฏิบัติ / NA ของแต่ละข้อ'} — ระบบคำนวณร้อยละใหม่อัตโนมัติ</p>
                             {showItemEditor && (
                                <div className="flex flex-col gap-4 max-h-[52vh] overflow-y-auto pr-1">
                                   {editForm.sections.map((sec, si) => {
                                      const single = (parseInt(editForm.numPeople) || 1) <= 1;
                                      // หัวข้อที่ประเมินได้เองและไม่มีข้อย่อย (ข้อความข้อ = ชื่อหัวข้อ) → แสดงเป็นแถวเดียวมีปุ่มแก้ ไม่ทำเป็นหัวเทาเปล่า
                                      const merged = sec.items.length === 1 && String(sec.items[0].text || '').trim() === String(sec.title || '').trim();
                                      const controls = (it, ii) => single ? (
                                         <div className="flex gap-1 shrink-0">
                                            {[['DONE', 'ปฏิบัติ', '#15803d', '#dcfce7'], ['NOT_DONE', 'ไม่ปฏิบัติ', '#b91c1c', '#fee2e2'], ['NA', 'NA', '#6b7280', '#f1f5f9']].map(([key, label, fg, bg]) => {
                                               const active = (key === 'DONE' && it.done > 0) || (key === 'NOT_DONE' && it.notDone > 0) || (key === 'NA' && it.na > 0);
                                               return <button key={key} type="button" onClick={() => setItemChoice(si, ii, key)} className="px-3 py-1.5 rounded-lg text-xs font-bold border-2 transition-colors" style={active ? { background: bg, color: fg, borderColor: fg } : { background: '#fff', color: '#94a3b8', borderColor: '#e5e7eb' }}>{label}</button>;
                                            })}
                                         </div>
                                      ) : (
                                         <div className="flex gap-2 shrink-0 items-center text-xs">
                                            <label className="flex items-center gap-1"><span className="text-[#15803d] font-bold">ปฏิบัติ</span><input type="number" min="0" value={it.done} onChange={e => setItemVal(si, ii, 'done', e.target.value)} className="w-14 p-1.5 border-2 border-gray-200 rounded-lg text-center font-bold outline-none focus:ring-2 focus:ring-[#16bba6]" /></label>
                                            <label className="flex items-center gap-1"><span className="text-[#b91c1c] font-bold">ไม่ปฏิบัติ</span><input type="number" min="0" value={it.notDone} onChange={e => setItemVal(si, ii, 'notDone', e.target.value)} className="w-14 p-1.5 border-2 border-gray-200 rounded-lg text-center font-bold outline-none focus:ring-2 focus:ring-[#16bba6]" /></label>
                                            <label className="flex items-center gap-1"><span className="text-slate-500 font-bold">NA</span><input type="number" min="0" value={it.na} onChange={e => setItemVal(si, ii, 'na', e.target.value)} className="w-14 p-1.5 border-2 border-gray-200 rounded-lg text-center font-bold outline-none focus:ring-2 focus:ring-[#16bba6]" /></label>
                                         </div>
                                      );
                                      return (
                                         <div key={si} className="border border-gray-200 rounded-2xl overflow-hidden">
                                            {!merged && <div className="bg-slate-100 px-4 py-2.5 font-bold text-[#32355c] text-sm">{sec.title || `หมวด ${si + 1}`}</div>}
                                            <div className="divide-y divide-gray-100">
                                               {sec.items.length === 0 ? (
                                                  <div className="p-3 text-sm text-slate-400 italic">ไม่มีข้อย่อยสำหรับหัวข้อนี้</div>
                                               ) : sec.items.map((it, ii) => (
                                                  <div key={ii} className={`p-3 flex flex-col sm:flex-row sm:items-center gap-2 ${merged ? 'bg-slate-50/60' : ''}`}>
                                                     <div className="flex-1 text-sm text-slate-700 font-medium min-w-0">{!merged && <span className="text-slate-400 mr-1 font-bold">{it.id}</span>}{it.text}</div>
                                                     {controls(it, ii)}
                                                  </div>
                                               ))}
                                            </div>
                                         </div>
                                      );
                                   })}
                                </div>
                             )}
                          </div>
                       )}
                    </div>
                    <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-3 shrink-0">
                       <button onClick={closeEditRecord} disabled={isSavingEdit} className="px-5 py-2.5 rounded-xl font-bold text-slate-600 bg-gray-100 hover:bg-gray-200 transition-colors disabled:opacity-50">ยกเลิก</button>
                       <button onClick={handleUpdateRecord} disabled={isSavingEdit} className="px-6 py-2.5 rounded-xl font-bold text-white bg-[#238885] hover:bg-[#16bba6] transition-colors shadow-md flex items-center gap-2 disabled:opacity-50">{isSavingEdit ? <Loader2 className="w-5 h-5 animate-spin" /> : <Edit className="w-5 h-5" />}{isSavingEdit ? 'กำลังบันทึก...' : 'บันทึกการแก้ไข'}</button>
                    </div>
                 </div>
              </div>
           )}

           {/* Modal เลือกแบบประเมินเพื่อพิมพ์ฟอร์มเปล่า */}
           {blankFormPickerOpen && (
              <div className="fixed inset-0 z-[10000] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 print:hidden" onClick={() => setBlankFormPickerOpen(false)}>
                 <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full max-h-[85vh] flex flex-col overflow-hidden" onClick={(e) => e.stopPropagation()}>
                    <div className="bg-[#285c6c] text-white px-6 py-5 flex items-center gap-3 font-bold text-xl shrink-0">
                       <Printer className="w-6 h-6" /> เลือกแบบประเมินที่จะพิมพ์ฟอร์มเปล่า
                    </div>
                    <div className="p-5 overflow-y-auto">
                       <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {dynamicChecklists && Object.keys(dynamicChecklists).map((type, index) => (
                             <button key={type} type="button" onClick={() => { setBlankFormPickerOpen(false); printBlankForm(type); }} className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-2xl text-left font-bold text-slate-700 hover:border-[#16bba6] hover:bg-[#16bba6]/5 transition-colors">
                                <span className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-[#285c6c]/10 text-[#285c6c] font-black text-sm">{index + 1}</span>
                                <span className="leading-tight">{type}</span>
                             </button>
                          ))}
                       </div>
                    </div>
                    <div className="px-6 py-4 border-t border-gray-100 flex justify-end shrink-0">
                       <button type="button" onClick={() => setBlankFormPickerOpen(false)} className="px-5 py-2.5 rounded-xl font-bold text-slate-600 bg-gray-100 hover:bg-gray-200 transition-colors">ปิด</button>
                    </div>
                 </div>
              </div>
           )}

           {/* Modal พรีวิวแบบฟอร์มเปล่า — เลือกบันทึก PDF หรือ สั่งพิมพ์ */}
           {blankFormPreview.isOpen && (
              <div className="fixed inset-0 z-[10001] bg-slate-900/90 backdrop-blur-sm flex flex-col p-3 sm:p-6 print:hidden">
                 <div className="bg-white rounded-t-2xl max-w-4xl w-full mx-auto shadow-lg shrink-0 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-black text-[#32355c] flex items-center gap-2"><Printer className="w-6 h-6 text-[#16bba6]"/> พรีวิวแบบฟอร์มเปล่า — {blankFormPreview.type}</h3>
                    <div className="flex flex-wrap gap-2">
                       <button onClick={doBlankFormSavePDF} disabled={isGeneratingPDF} className="px-4 py-2.5 rounded-xl font-bold text-white bg-[#f1a164] hover:bg-[#de8f55] transition-colors shadow-md flex items-center gap-2 disabled:opacity-50">
                          {isGeneratingPDF ? <Loader2 className="w-5 h-5 animate-spin"/> : <Download className="w-5 h-5"/>} {isGeneratingPDF ? 'กำลังสร้าง...' : 'บันทึก PDF'}
                       </button>
                       <button onClick={doBlankFormPrint} disabled={isGeneratingPDF} className="px-4 py-2.5 rounded-xl font-bold text-white bg-[#238885] hover:bg-[#16bba6] transition-colors shadow-md flex items-center gap-2 disabled:opacity-50">
                          <Printer className="w-5 h-5"/> สั่งพิมพ์
                       </button>
                       <button onClick={() => setBlankFormPreview({ isOpen: false, type: '', html: '' })} disabled={isGeneratingPDF} className="px-4 py-2.5 rounded-xl font-bold text-slate-600 bg-gray-100 hover:bg-gray-200 transition-colors disabled:opacity-50">ปิด</button>
                    </div>
                 </div>
                 <div className="flex-1 w-full max-w-4xl mx-auto bg-slate-200 rounded-b-2xl overflow-hidden">
                    <iframe ref={blankFormIframeRef} srcDoc={blankFormPreview.html} title="พรีวิวแบบฟอร์มเปล่า" className="w-full h-full bg-white" style={{ border: 'none' }} />
                 </div>
                 <p className="text-center text-xs text-slate-300 mt-2 shrink-0 px-4"><b>บันทึก PDF</b> = ดาวน์โหลดไฟล์ลงเครื่อง (ใช้ได้บนมือถือ/แท็บเล็ต) &nbsp;|&nbsp; <b>สั่งพิมพ์</b> = เปิดหน้าต่างพิมพ์ (เลือกเครื่องพิมพ์ หรือ Save as PDF)</p>
              </div>
           )}

           {/* Loading Screen Overlay สำหรับ Export PDF */}
           {isGeneratingPDF && !pdfPreviewState.isOpen && (
              <div className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-white/95 backdrop-blur-sm">
                 <Loader2 className="w-20 h-20 animate-spin text-[#16bba6] mb-6" />
                 <h2 className="text-4xl font-black text-[#32355c] mb-2">กำลังสร้างเอกสาร PDF...</h2>
                 <p className="text-xl font-bold text-slate-500">กรุณารอสักครู่ ระบบกำลังจัดเตรียมหน้าเอกสารให้สมบูรณ์</p>
              </div>
           )}

           <nav className="bg-[#32355c] border-b-4 border-[#285c6c] text-white sticky top-0 z-50 shadow-xl print:hidden">
              <div className="max-w-7xl mx-auto px-6">
                 <div className="flex items-center justify-between h-20">
                    <div className="flex items-center gap-4 font-black text-xl md:text-2xl"><Activity className="w-8 h-8 text-[#16bba6]" /> ระบบกำกับติดตาม IC</div>
                    <div className="hidden lg:flex gap-3 w-full md:w-auto justify-center">
                       <button onClick={() => setViewMode('department')} className={`flex-1 sm:flex-none px-6 py-3 rounded-xl text-lg font-bold transition-all flex items-center justify-center gap-3 ${viewMode === 'department' ? 'bg-[#16bba6] text-white shadow-lg' : 'text-slate-300 hover:bg-[#285c6c] hover:text-white'}`}><FileText className="w-6 h-6" /> หน้าประเมิน</button>
                       <button onClick={() => setViewMode('hospital')} className={`flex-1 sm:flex-none px-6 py-3 rounded-xl text-lg font-bold transition-all flex items-center justify-center gap-3 ${viewMode === 'hospital' ? 'bg-[#e9c460] text-[#32355c] shadow-lg' : 'text-slate-300 hover:bg-[#285c6c] hover:text-white'}`}><LayoutDashboard className="w-6 h-6" /> Dashboard</button>
                       <button onClick={() => setViewMode('icn')} className={`flex-1 sm:flex-none px-6 py-3 rounded-xl text-lg font-bold transition-all flex items-center justify-center gap-3 ${viewMode === 'icn' ? 'bg-[#16bba6] text-white shadow-lg' : 'text-slate-300 hover:bg-[#285c6c] hover:text-white'}`}><Building2 className="w-6 h-6" /> การนิเทศ ICN</button>
                       <button onClick={() => setViewMode('history')} className={`flex-1 sm:flex-none px-6 py-3 rounded-xl text-lg font-bold transition-all flex items-center justify-center gap-3 ${(viewMode === 'history' || viewMode === 'settings') ? 'bg-[#f1a164] text-white shadow-lg' : 'text-slate-300 hover:bg-[#285c6c] hover:text-white'}`}><User className="w-6 h-6" /> แอดมิน</button>
                    </div>
                 </div>
              </div>
           </nav>

           {/* แถบเมนูล่างสำหรับมือถือ/ไอแพด (แสดงเฉพาะจอเล็กกว่า lg) */}
           <nav className="fixed bottom-0 inset-x-0 z-50 bg-[#32355c] border-t-4 border-[#285c6c] shadow-[0_-4px_12px_rgba(0,0,0,0.25)] lg:hidden print:hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
              <div className="grid grid-cols-4">
                 {[
                   { mode: 'department', label: 'หน้าประเมิน', Icon: FileText, active: 'text-[#16bba6]' },
                   { mode: 'hospital', label: 'Dashboard', Icon: LayoutDashboard, active: 'text-[#e9c460]' },
                   { mode: 'icn', label: 'นิเทศ ICN', Icon: Building2, active: 'text-[#16bba6]' },
                   { mode: 'history', label: 'แอดมิน', Icon: User, active: 'text-[#f1a164]', group: ['history', 'settings'] },
                 ].map(({ mode, label, Icon, active, group }) => {
                   const isActive = group ? group.includes(viewMode) : viewMode === mode;
                   return (
                   <button key={mode} onClick={() => setViewMode(mode)} className={`flex flex-col items-center justify-center gap-1 py-2.5 px-0.5 font-bold text-[11px] transition-colors ${isActive ? active : 'text-slate-300 hover:text-white'}`}>
                      <Icon className="w-6 h-6" />
                      <span className="leading-none whitespace-nowrap">{label}</span>
                   </button>
                 );})}
              </div>
           </nav>

           {viewMode === 'settings' ? <SettingsView /> : viewMode === 'hospital' ? <HospitalSummaryView /> : viewMode === 'icn' ? <ICNView /> : viewMode === 'history' ? <HistoryView /> : (
              <div className="flex flex-col items-center w-full">
                <div id="report-content" className="w-full max-w-7xl bg-white pb-10 print:bg-white rounded-3xl mt-8 shadow-sm border border-gray-200">
                  <header className="bg-gradient-to-r from-[#32355c] to-[#285c6c] rounded-t-3xl text-white shadow-md print:bg-transparent print:text-black print:border-none print:shadow-none relative">
                    <div className="px-10 py-12">
                      <div className="flex items-center gap-4 mb-4"><Activity className="w-12 h-12 text-[#16bba6] print:hidden" /><h1 className="text-3xl md:text-5xl font-black tracking-tight">แบบประเมินและกำกับติดตามมาตรฐาน IC</h1></div>
                      <p className="text-slate-200 print:text-gray-600 text-lg md:text-xl font-medium mt-4">งานควบคุมและป้องกันการติดเชื้อในโรงพยาบาล (IC) | โรงพยาบาลศรีสังวรสุโขทัย</p>
                      <p className="text-[#8ab278] text-sm mt-3 print:text-gray-500 flex items-center gap-1.5 font-bold"><Clock className="w-5 h-5" /> ข้อมูล ณ วันที่ {new Date().toLocaleString('th-TH')} น.</p>
                    </div>
                  </header>

                  <main className="px-8 py-8">
                    <section className="bg-slate-50 p-8 rounded-3xl shadow-sm border-2 border-gray-200 pdf-no-break mb-10 relative z-30 print:bg-white print:border-gray-300 print:shadow-none">
                      <h2 className="text-2xl font-black text-[#285c6c] mb-6 flex items-center gap-3 border-b-2 border-gray-200 pb-4 print:text-slate-900"><Building2 className="w-8 h-8 text-[#16bba6]" /> ข้อมูลการนิเทศ</h2>
                      <div className="flex flex-col gap-6">
                        <div>
                          <label className="flex items-center gap-3 text-lg font-bold text-slate-800 mb-3 print:text-gray-800">
                             เลือกแบบประเมิน
                             {isSyncingChecklist && <span className="text-sm font-bold text-[#16bba6] flex items-center gap-1 animate-pulse print:hidden"><RefreshCw className="w-4 h-4 animate-spin" /> กำลังซิงค์ข้อมูล...</span>}
                          </label>
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {dynamicChecklists && Object.keys(dynamicChecklists).map((type, index) => (
                              <label key={type} className={`flex items-center gap-3 cursor-pointer p-4 border-2 rounded-2xl transition-all duration-300 text-lg font-bold shadow-sm ${assessmentType === type ? (index < 6 ? 'bg-gradient-to-r from-blue-600 to-indigo-800 border-indigo-600 text-white shadow-lg shadow-blue-500/30' : 'bg-gradient-to-r from-emerald-500 to-teal-800 border-teal-600 text-white shadow-lg shadow-emerald-500/30') : 'bg-white border-gray-300 hover:border-gray-400 hover:bg-gray-50 text-slate-700'}`}>
                                <input type="radio" name="assessmentType" className={`w-6 h-6 shrink-0 focus:ring-offset-2 ${index < 6 ? 'text-blue-500 focus:ring-blue-500' : 'text-emerald-500 focus:ring-emerald-500'}`} checked={assessmentType === type} onChange={() => { setAssessmentType(type); handleNewAssessment(); }}/>
                                {index < 6 ? <NurseCap className={`w-7 h-7 shrink-0 ${assessmentType === type ? 'text-yellow-300' : 'text-[#f1a164]'}`} /> : <Building2 className={`w-6 h-6 shrink-0 ${assessmentType === type ? 'text-emerald-200' : 'text-[#285c6c]'}`} />}
                                <span className="whitespace-nowrap overflow-hidden text-ellipsis leading-tight">{index + 1}. {type}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                        
                        <div className="print:hidden">
                          <button type="button" onClick={() => setBlankFormPickerOpen(true)} className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-[#285c6c] bg-white border-2 border-[#285c6c]/40 hover:bg-[#285c6c] hover:text-white transition-colors shadow-sm">
                             <Printer className="w-5 h-5" /> พิมพ์แบบฟอร์มเปล่า (สำหรับสำรวจภาคสนาม)
                          </button>
                          <p className="text-sm text-slate-500 mt-2 font-medium">พิมพ์ฟอร์มว่างออกกระดาษเพื่อถือไปกรอกมือขณะสำรวจ แล้วค่อยนำมาบันทึกในระบบภายหลัง</p>
                        </div>

                        <div>
                          <label className="block text-lg font-bold text-slate-800 mb-3">จำนวนผู้ที่รับการประเมินหรือเหตุการณ์ <span className="text-rose-500">*</span></label>
                          <select className="w-full p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#16bba6] outline-none text-lg bg-white text-slate-900 font-bold shadow-sm" value={numPeople} onChange={(e) => { const val = parseInt(e.target.value); setNumPeople(val); setCompletedPeople({}); if (activeTab !== 'summary' && parseInt(activeTab) >= val) { setActiveTab("summary"); } }}>
                            {[...Array(10)].map((_, i) => <option key={i+1} value={i+1}>{i+1} คน/เหตุการณ์</option>)}
                          </select>
                        </div>

                        {(assessmentType === '5 Moment' || assessmentType === '7 Step') && (
                          <div className="animate-in fade-in slide-in-from-top-2">
                            <label className="block text-lg font-bold text-slate-800 mb-3">ตำแหน่งผู้รับการประเมิน <span className="text-rose-500">*</span></label>
                            <select className="w-full p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#16bba6] outline-none text-lg bg-white text-slate-900 font-bold shadow-sm" value={evaluateeRole} onChange={(e) => setEvaluateeRole(e.target.value)}>
                              <option value="">-- เลือกตำแหน่ง --</option>{EVALUATEE_ROLES.map(role => <option key={role} value={role}>{role}</option>)}
                            </select>
                          </div>
                        )}

                        <div><SearchableSelect label={<><User className="w-5 h-5 inline mr-2" /> ผู้ประเมิน <span className="text-rose-500">*</span></>} placeholder="เลือก หรือพิมพ์ค้นหาชื่อผู้ประเมิน..." options={assessorList} value={assessorName} onChange={setAssessorName} /></div>

                        {assessorName === 'อื่นๆ' && (
                          <div className="animate-in fade-in slide-in-from-top-2">
                            <label className="block text-lg font-bold text-slate-800 mb-3">ระบุชื่อผู้ประเมินอื่นๆ <span className="text-rose-500">*</span></label>
                            <input type="text" placeholder="พิมพ์ชื่อ-สกุลผู้ประเมิน..." className="w-full p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#16bba6] outline-none text-lg bg-white text-slate-900 font-bold shadow-sm placeholder-gray-400" value={otherAssessorName} onChange={(e) => setOtherAssessorName(e.target.value)} />
                          </div>
                        )}

                        <div>
                          <label className="block text-lg font-bold text-slate-800 mb-3">ประเภทหน่วยงาน <span className="text-rose-500">*</span></label>
                          <div className="flex flex-col sm:flex-row gap-4">
                            <label className={`flex items-center gap-3 cursor-pointer p-4 border-2 rounded-xl flex-1 transition-all text-lg font-bold shadow-sm ${deptType === 'OPD' ? 'bg-[#32355c] border-[#32355c] text-white' : 'bg-white border-gray-300 hover:bg-gray-50 text-slate-700'}`}><input type="radio" name="deptType" className="w-6 h-6 text-[#16bba6] focus:ring-[#16bba6]" checked={deptType === 'OPD'} onChange={() => { setDeptType('OPD'); setDepartment(''); }} /><span>OPD</span></label>
                            <label className={`flex items-center gap-3 cursor-pointer p-4 border-2 rounded-xl flex-1 transition-all text-lg font-bold shadow-sm ${deptType === 'IPD' ? 'bg-[#32355c] border-[#32355c] text-white' : 'bg-white border-gray-300 hover:bg-gray-50 text-slate-700'}`}><input type="radio" name="deptType" className="w-6 h-6 text-[#16bba6] focus:ring-[#16bba6]" checked={deptType === 'IPD'} onChange={() => { setDeptType('IPD'); setDepartment(''); }} /><span>IPD</span></label>
                            <label className={`flex items-center gap-3 cursor-pointer p-4 border-2 rounded-xl flex-1 transition-all text-lg font-bold shadow-sm ${deptType === 'กลุ่มงานให้บริการผู้ป่วย' ? 'bg-[#32355c] border-[#32355c] text-white' : 'bg-white border-gray-300 hover:bg-gray-50 text-slate-700'}`}><input type="radio" name="deptType" className="w-6 h-6 text-[#16bba6] focus:ring-[#16bba6]" checked={deptType === 'กลุ่มงานให้บริการผู้ป่วย'} onChange={() => { setDeptType('กลุ่มงานให้บริการผู้ป่วย'); setDepartment(''); }} /><span className="whitespace-nowrap overflow-hidden text-ellipsis leading-tight">กลุ่มงานให้บริการฯ</span></label>
                          </div>
                        </div>

                        {deptType && (
                          <div className="animate-in fade-in slide-in-from-top-2">
                            <SearchableSelect label={<>หน่วยงานที่รับการประเมิน <span className="text-rose-500">*</span></>} placeholder="เลือกหน่วยงาน หรือพิมพ์ค้นหา..." options={deptType === 'OPD' ? OPD_LIST : deptType === 'IPD' ? IPD_LIST : SERVICE_DEPT_LIST} value={department} onChange={setDepartment} />
                          </div>
                        )}

                        {department === 'อื่นๆ' && (
                          <div className="animate-in fade-in slide-in-from-top-2">
                            <label className="block text-lg font-bold text-slate-800 mb-3">ระบุหน่วยงานอื่นๆ <span className="text-rose-500">*</span></label>
                            <input type="text" placeholder="พิมพ์ชื่อหน่วยงาน..." className="w-full p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#16bba6] outline-none text-lg bg-white text-slate-900 font-bold shadow-sm placeholder-gray-400" value={otherDepartment} onChange={(e) => setOtherDepartment(e.target.value)} />
                          </div>
                        )}
                      </div>
                    </section>

                    <div className="print:hidden mb-10 bg-white p-3 rounded-3xl border-2 border-gray-200 sticky top-24 z-10 shadow-md">
                      <div className="flex overflow-x-auto gap-3 pb-1 hide-scrollbar">
                          {[...Array(numPeople)].map((_, i) => (
                            <button key={i} onClick={() => setActiveTab(i.toString())} className={`px-8 py-4 whitespace-nowrap rounded-2xl font-black text-lg transition-all ${activeTab === i.toString() ? 'bg-[#285c6c] text-white shadow-lg' : 'bg-gray-50 border-2 border-gray-200 text-slate-500 hover:bg-gray-100 hover:text-slate-800 hover:border-gray-300'}`}>
                                {completedPeople[i] ? <CheckCircle2 className="inline w-6 h-6 mr-2 text-[#16bba6]" /> : null} คนที่/เหตุการณ์ที่ {i+1}
                            </button>
                          ))}
                          <div className="w-px bg-gray-300 mx-2 my-2"></div>
                          <button onClick={handleTabChangeToSummary} className={`px-8 py-4 whitespace-nowrap rounded-2xl font-black text-lg transition-all flex items-center ${activeTab === "summary" ? 'bg-[#32355c] text-white shadow-lg' : 'bg-indigo-50 border-2 border-indigo-100 text-indigo-700 hover:bg-indigo-100 hover:border-indigo-200'}`}>
                            <Calculator className="w-6 h-6 mr-2"/> ภาพรวมหน่วยงาน
                          </button>
                      </div>
                    </div>

                    {[...Array(numPeople)].map((_, i) => (
                      <PersonView key={i} pIndex={i} />
                    ))}

                    <SummaryView />

                  </main>
                </div>
                
                <div className="w-full max-w-7xl mx-auto px-4 mt-8">
                  <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border-2 border-gray-200 flex flex-col gap-6 pdf-no-break">
                    <h2 className="text-2xl font-black text-[#285c6c] flex items-center gap-3 border-b-2 border-gray-200 pb-4 print:text-black"><FileText className="w-8 h-8 text-[#16bba6]" /> สรุปความเห็นการนิเทศ</h2>
                    <div>
                      <label className="block text-lg font-bold text-slate-800 mb-3">💚 ข้อชื่นชม</label>
                      <textarea rows={3} placeholder="บันทึกข้อชื่นชม / จุดเด่นที่พบ..." className="w-full p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#16bba6] outline-none text-lg bg-white text-slate-900 font-medium shadow-sm placeholder-gray-400 resize-y leading-relaxed print:border-gray-400" value={commendation} onChange={(e) => setCommendation(e.target.value)} />
                    </div>
                    <div>
                      <label className="block text-lg font-bold text-slate-800 mb-3">📝 ข้อเสนอแนะ</label>
                      <textarea rows={3} placeholder="บันทึกข้อเสนอแนะ / สิ่งที่ควรปรับปรุง..." className="w-full p-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-[#16bba6] outline-none text-lg bg-white text-slate-900 font-medium shadow-sm placeholder-gray-400 resize-y leading-relaxed print:border-gray-400" value={suggestion} onChange={(e) => setSuggestion(e.target.value)} />
                    </div>
                  </div>
                </div>

                <div className="w-full max-w-7xl mx-auto px-4 mt-8 print:hidden">
                  <div className="flex justify-end gap-4">
                    {!hasSubmitted ? (
                      <button className={`flex items-center gap-3 px-12 py-5 text-white rounded-3xl font-black text-xl transition-all shadow-xl ${isSubmitting ? 'bg-[#16bba6]/50 cursor-not-allowed' : 'bg-[#238885] hover:bg-[#16bba6] hover:-translate-y-1'}`} onClick={handleSubmit} disabled={isSubmitting}>
                        {isSubmitting ? <Loader2 className="w-7 h-7 animate-spin" /> : <Calculator className="w-7 h-7" />} {isSubmitting ? 'กำลังบันทึก...' : 'บันทึกเพื่อดูสรุปผลหน่วยงาน'}
                      </button>
                    ) : (
                      <div className="flex flex-col sm:flex-row flex-wrap items-center gap-4 w-full sm:w-auto">
                        <span className="flex items-center text-[#4d6b40] font-black sm:mr-4 bg-[#8ab278]/20 border-2 border-[#8ab278] px-8 py-4 rounded-3xl w-full sm:w-auto justify-center shadow-md text-xl"><CheckCircle2 className="w-7 h-7 mr-3 text-[#4d6b40]" /> บันทึกเรียบร้อย</span>
                        <div className="flex flex-wrap gap-4 w-full sm:w-auto">
                          <button onClick={handleNewAssessment} className="flex-1 sm:flex-none flex items-center justify-center gap-3 px-10 py-4 bg-white border-4 border-[#32355c] text-[#32355c] rounded-3xl font-black text-xl hover:bg-slate-50 transition-colors shadow-lg hover:-translate-y-1"><Building2 className="w-7 h-7"/> ประเมินตึกต่อไป</button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

              </div>
           )}

           <footer className="w-full max-w-7xl mx-auto px-4 mt-20 pb-12 pt-10 border-t-2 border-gray-200 text-center text-slate-500 text-base md:text-lg font-medium print:hidden">
              <p><strong>การพัฒนา:</strong> กลุ่มงานการพยาบาลด้านการควบคุมและป้องกันการติดเชื้อ กลุ่มการพยาบาล</p>
              <p className="mt-2">โรงพยาบาลศรีสังวรสุโขทัย (ปีที่พัฒนา: พ.ศ. 2569)</p>
              <p className="mt-4 font-black text-slate-400 tracking-widest text-sm">VERSION 1.0.0</p>
           </footer>

        </div>
      );
    }

    // ตัวดักจับข้อผิดพลาดระดับแอป — กัน error ตอนเรนเดอร์/useEffect ทำให้ทั้งแอปกลายเป็นจอขาว (โดยเฉพาะบนมือถือ/ไอแพด)
    class ErrorBoundary extends React.Component {
      constructor(props) { super(props); this.state = { hasError: false, msg: '' }; }
      static getDerivedStateFromError(err) { return { hasError: true, msg: (err && err.message) ? err.message : String(err) }; }
      componentDidCatch(err, info) { try { console.error('App crashed:', err, info); } catch (e) {} }
      render() {
        if (this.state.hasError) {
          return (
            <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px', fontFamily: "'Sarabun', sans-serif", textAlign: 'center', color: '#32355c', background: '#f8fafc' }}>
              <div style={{ fontSize: '56px', marginBottom: '12px' }}>⚠️</div>
              <h1 style={{ fontSize: '22px', fontWeight: 800, margin: '0 0 8px' }}>เกิดข้อผิดพลาดในการแสดงผล</h1>
              <p style={{ fontSize: '16px', color: '#64748b', margin: '0 0 20px', maxWidth: '440px' }}>ระบบพบปัญหาชั่วคราว กรุณากดปุ่มด้านล่างเพื่อโหลดใหม่ หากยังพบปัญหา โปรดถ่ายภาพหน้าจอนี้แจ้งผู้ดูแลระบบ</p>
              <button onClick={() => { try { location.reload(); } catch (e) {} }} style={{ background: '#16bba6', color: '#fff', border: 'none', borderRadius: '12px', padding: '12px 28px', fontSize: '16px', fontWeight: 700, cursor: 'pointer', marginBottom: '16px' }}>🔄 โหลดหน้าใหม่</button>
              <pre style={{ fontSize: '12px', color: '#94a3b8', maxWidth: '90vw', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>{this.state.msg}</pre>
            </div>
          );
        }
        return this.props.children;
      }
    }

    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(<ErrorBoundary><App /></ErrorBoundary>);
  