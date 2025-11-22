// --- 1. CONFIGURATION ---
const SUPABASE_URL = 'https://mcvjncgpqpxtfbgrlrbs.supabase.co';
const SUPABASE_KEY = 'sb_publishable_ulhUR63NA2EtVUOtltO4Bg_vD6D9YYV'; 

// --- 2. DEFAULTS & STORAGE KEYS ---
const BILL_DB_KEY = 'billGenDB_Finalv12';
const LOCAL_STUDENTS_KEY = 'tcc_students_offline_v1';
const LOCAL_SETTINGS_KEY = 'tcc_settings_offline_v1';

const DEFAULT_BILL_TEMPLATE = `
<style>
    /* MODERN INVOICE TEMPLATE SAME AS BEFORE... */
    .invoice-box { font-family: 'Roboto', sans-serif; margin: 0; padding: 30px; font-size: 16px; color: #333; background-color: #ffffff; line-height: 1.5; max-width: 800px; box-shadow: 0 0 15px rgba(0, 0, 0, 0.05); }
    /* ... (Keeping CSS short for response, use your original CSS string here) ... */
    .page { width: 100%; page-break-after: always; } .page:last-child { page-break-after: avoid; }
    .header-section { display: table; width: 100%; margin-bottom: 25px; }
    .header-title { display: table-cell; font-family: 'Impact', sans-serif; font-size: 38px; font-weight: normal; text-align: left; color: #222; vertical-align: middle; }
    .header-invoice-title { display: table-cell; font-size: 28px; font-weight: 700; text-align: right; color: #555; vertical-align: middle; text-transform: uppercase; }
    .details-table { width: 100%; border-collapse: collapse; margin-bottom: 25px; } .details-table td { border: 1px solid #ccc; padding: 10px 12px; } .details-table .label { font-weight: 700; width: 120px; background-color: #f9f9f4; }
    .summary-layout-table { width: 100%; border-spacing: 0; margin-bottom: 25px; } .summary-layout-table > tbody > tr > td { padding: 0; vertical-align: top; }
    .summary-left-col { width: 55%; padding-right: 15px; } .summary-right-col { width: 45%; padding-left: 15px; }
    .section-title { font-size: 18px; font-weight: 700; color: #0056b3; margin-bottom: 10px; border-bottom: 2px solid #0056b3; padding-bottom: 5px; }
    .payment-history-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; } .payment-history-table th, .payment-history-table td { border: 1px solid #ccc; padding: 8px 10px; text-align: left; } .payment-history-table th { background-color: #f4f4f4; font-weight: 700; } .payment-history-table td { font-size: 15px; }
    .account-details-box { border: 1px solid #0056b3; background-color: #fafdff; padding: 12px; margin-bottom: 20px; line-height: 1.6; font-size: 15px; } .account-details-box strong { color: #0056b3; }
    .summary-table { width: 100%; border-collapse: collapse; font-size: 15px; } .summary-table td { padding: 10px 8px; border-bottom: 1px solid #eee; } .summary-table .label { font-weight: 500; color: #444; } .summary-table .value { text-align: right; font-weight: 700; } .summary-table .total-row td { font-size: 18px; font-weight: 700; color: #0056b3; border-top: 2px solid #0056b3; border-bottom: none; }
    .amount-in-words { margin-bottom: 20px; font-size: 15px; } .amount-in-words .label { font-weight: 700; } .cut-line { border-top: 2px dashed #999; margin: 30px 0; }
    .slip .section-title { font-size: 16px; color: #333; border-bottom: 1px solid #777; } .slip-table { width: 100%; border-collapse: collapse; font-size: 15px; } .slip-table td { padding: 6px 0; } .slip-table .label { font-weight: 700; padding-right: 10px; }
    .page-2-header-table { width: 100%; margin-bottom: 15px; font-size: 16px; border-collapse: collapse; } .page-2-header-table td { padding: 8px; border-bottom: 1px solid #eee; } .page-2-header-table .label { font-weight: 700; color: #0056b3; }
    .items-table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 15px; } .items-table th, .items-table td { border: 1px solid #ccc; padding: 10px 12px; text-align: left; } .items-table th { background-color: #0056b3; color: #ffffff; font-weight: 700; padding: 10px 5px; font-size: 13px; text-align: center; } .items-table tbody tr:nth-child(even) { background-color: #f9f9f9; } .items-table td { padding: 8px 5px; font-size: 13px; } .items-table td.number { text-align: right; }
    .items-table tfoot .total-row td { font-weight: 700; border-top: 3px solid #0056b3; } .items-table tfoot .total-label { text-align: right; padding-right: 20px; font-size: 16px; } .items-table tfoot .total-value { text-align: right; font-size: 16px; padding-right: 10px; }
</style>
<div class="invoice-box" id="pdf-content">
    <div class="page">
        <div class="header-section"><div class="header-title">EXPRESS COURIER LINK</div><div class="header-invoice-title"><b>Invoice Bill</b></div></div>
        <table class="details-table"><tr><td class="label">Billing Month</td><td>{{bill.month_display}}</td><td class="label">Invoice Date</td><td>{{bill.print_date}}</td></tr><tr><td class="label">Branch</td><td>{{bill.branch}}</td><td class="label">Station</td><td>Haveli Lakha</td></tr><tr><td class="label">Address</td><td colspan="3">{{bill.address}}</td></tr></table>
        <table class="summary-layout-table"><tr><td class="summary-left-col"><div class="section-title">Payment History</div><table class="payment-history-table"><thead><tr><th>Month</th><th>Total Row</th><th>Total Payment</th></tr></thead><tbody><tr><td>{{bill.month_display}}</td><td>{{bill.item_count}}</td><td>{{bill.total_formatted}}</td></tr></tbody></table></td><td class="summary-right-col"><div class="account-details-box"><strong>Station Account:</strong><br>NTN NO#...4660554-3<br>EXPRESS COURIER LINK<br># ACCOUNT NO :10987900719703</div><div class="section-title">Current Bill Summary</div><table class="summary-table"><tr><td class="label">Total Shipments</td><td class="value">{{bill.item_count}}</td></tr><tr><td class="label">Fuel Charges</td><td class="value">{{bill.fuel_charges}}</td></tr><tr class="total-row"><td class="label">Net Amount Payable</td><td class="value">{{bill.total_formatted}}</td></tr></table></td></tr></table>
        <div class="amount-in-words"><span class="label">Amount in Words:</span> <span>{{bill.total_in_words}}</span></div><div class="cut-line"></div>
        <div class="slip"><div class="section-title">BANK COPY</div><table class="slip-table"><tr><td class="label">Branch:</td><td>{{bill.branch}}</td><td class="label">Month:</td><td>{{bill.month_display}}</td></tr><tr><td class="label">Total Amount:</td><td>{{bill.total_formatted}}</td><td class="label" style="padding-left: 30px;">Signature:</td><td style="border-bottom: 1px solid #000; min-width: 120px;"></td></tr></table></div>
    </div>
    <div class="page">
        <div class="header-section"><div class="header-title">EXPRESS COURIER LINK</div><div class="header-invoice-title"><b>Invoice Detail</b></div></div>
        <table class="page-2-header-table"><tr><td class="label" style="width: 120px;">BILL MONTH</td><td>{{bill.month_display}}</td><td class="label" style="width: 80px;">BRANCH</td><td style="width: 40%;">{{bill.branch}}</td></tr></table>
        <table class="items-table"><thead><tr><th>Tracking No</th><th>DATE</th><th>DEST</th><th>Weight</th><th>Amount</th><th>Tracking No</th><th>DATE</th><th>DEST</th><th>Weight</th><th>Amount</th></tr></thead><tbody>{{bill.items_rows}}</tbody><tfoot><tr class="total-row"><td colspan="8" class="total-label">Grand Total:</td><td colspan="2" class="total-value">{{bill.total_formatted}}</td></tr></tfoot></table>
    </div>
</div>`;

let supabase = null;
const state = { 
    activeTab: 'new-admission', 
    menuSearch: '', 
    collapsedSections: {}, 
    students: [], 
    courierList: [], 
    settings: { 
        departments: ['CS', 'Arts', 'Commerce'], programs: ['ICS', 'FA', 'FSc'], sections: ['Morning'], 
        banks: ['Meezan Bank', 'JazzCash'], couriers: ['TCS', 'Leopard', 'Post Office'], 
        destinations: ['Lahore', 'Sahiwal'], branches: ['Main Branch'],
        workByList: ['Admin', 'Staff A'], taskList: ['Pending Call', 'Fee Reminder'],
        objectionTypes: ['Document Missing', 'Fee Pending', 'Other'],
        billTemplate: DEFAULT_BILL_TEMPLATE
    }
};
let billState = { bills: [], settings: { lastTrackingNumber: '1000', rates: { Document: 32, Parcel: 43 } } };

// --- 3. INIT ---
window.addEventListener('DOMContentLoaded', async () => {
    if(window.supabase) { supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY); console.log("✅ DB Connected"); }
    
    // 1. Load Local Backup first (Fastest)
    loadLocalData();
    loadBillData(); 
    
    // 2. Setup Online/Offline Listeners
    window.addEventListener('online',  handleConnectionChange);
    window.addEventListener('offline', handleConnectionChange);
    handleConnectionChange(); // Initial check

    // 3. Try to fetch fresh data if online
    await fetchData(); 
    
    setupRealtime(); 
    renderSidebar(); 
    renderMainContent();
});

function handleConnectionChange() {
    const isOnline = navigator.onLine;
    const statusText = document.getElementById('status-text');
    const statusDot = document.getElementById('status-dot');
    const container = document.getElementById('connection-status');

    if(isOnline) {
        statusText.innerText = "Online (Synced)";
        statusDot.className = "w-2 h-2 rounded-full bg-emerald-500 animate-pulse";
        container.className = "flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700";
        // Try to sync if we just came online
        fetchData();
    } else {
        statusText.innerText = "Offline (Local Only)";
        statusDot.className = "w-2 h-2 rounded-full bg-rose-500";
        container.className = "flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50 border border-rose-200 text-xs font-bold text-rose-700";
    }
}

// Update Label function to show "Uploading..."
function setStatusUploading() {
    if(!navigator.onLine) return;
    document.getElementById('status-text').innerText = "Uploading...";
    document.getElementById('status-dot').className = "w-2 h-2 rounded-full bg-amber-500 animate-ping";
}

function loadLocalData() {
    // Load Students from LocalStorage
    const savedStudents = localStorage.getItem(LOCAL_STUDENTS_KEY);
    if (savedStudents) {
        state.students = JSON.parse(savedStudents);
        console.log("Loaded students from LocalStorage");
    }
    
    // Load Settings from LocalStorage
    const savedSettings = localStorage.getItem(LOCAL_SETTINGS_KEY);
    if(savedSettings) {
        state.settings = { ...state.settings, ...JSON.parse(savedSettings) };
    }
}

async function fetchData() {
    if(!navigator.onLine || !supabase) return;

    try {
        setStatusUploading(); // Show syncing status
        
        // Fetch Students
        const { data: sData } = await supabase.from('students').select('*'); 
        if(sData) {
            state.students = sData.map(r => ({ id: r.student_id, ...r.data }));
            // Update LocalStorage backup
            localStorage.setItem(LOCAL_STUDENTS_KEY, JSON.stringify(state.students));
        }

        // Fetch Settings
        const { data: cData } = await supabase.from('settings').select('config').eq('id', 'global_config').single(); 
        if(cData) {
            state.settings = { ...state.settings, ...cData.config };
            localStorage.setItem(LOCAL_SETTINGS_KEY, JSON.stringify(state.settings));
        }
        
        handleConnectionChange(); // Reset to Online status
        renderSidebar(); // Re-render if new data came in
        if(document.getElementById('res-area')) { /* If search open, refresh it maybe? */ }
        
    } catch (e) {
        console.error("Fetch Error:", e);
    }
}

function setupRealtime() { 
    if(supabase && navigator.onLine) {
        supabase.channel('public:all').on('postgres_changes', { event: '*', schema: 'public' }, () => fetchData()).subscribe(); 
    }
}

// --- 4. SIDEBAR & UI LOGIC (UNCHANGED MOSTLY) ---
function renderSidebar() {
    const menu = [
        { type: 'header', label: '01 SECTION: BILL GENERATE' },
        { id: 'new-bill', label: 'New Bill', icon: 'plus-square' },
        { id: 'bill-print', label: 'Generate Bill Print', icon: 'printer' },
        { id: 'bill-history', label: 'History (Last Month)', icon: 'history' },
        { id: 'bill-settings', label: 'Settings', icon: 'settings' }, 

        { type: 'header', label: 'SECTION: ADMISSION' },
        { id: 'new-admission', label: 'New Admission', icon: 'user-plus' },
        { id: 'update-admission', label: 'Update Admission', icon: 'user-check' },
        { id: 'update-fee', label: 'Update Fee', icon: 'credit-card' },
        { id: 'send-courier', label: 'Send Courier', icon: 'send' }, 
        { id: 'objection', label: 'Objection', icon: 'alert-triangle' },
        { id: 'result-card', label: 'Result Card', icon: 'file-text' }, 
        { id: 'complete-work', label: 'Complete Work', icon: 'check-circle' }, 
        { id: 'student-history', label: 'History Logs', icon: 'scroll' },
        
        { type: 'header', label: 'EXTRA' },
        { id: 'find-student', label: 'Find Student', icon: 'search' },
        { id: 'aiou-student', label: 'AIOU Student', icon: 'graduation-cap' },
        { id: 'add-task', label: 'Add Task', icon: 'list' },

        { type: 'header', label: 'TRACKING' },
        { id: 'tracking', label: 'Complete Status Show', icon: 'radar' }
    ];

    let html = '';
    let currentHeader = '';
    let visibleItems = 0;

    menu.forEach(i => {
        if(state.menuSearch) {
            if(i.type === 'header') return; 
            if(!i.label.toLowerCase().includes(state.menuSearch)) return; 
        }

        if (i.type === 'header') {
            currentHeader = i.label;
            const isClosed = state.collapsedSections[currentHeader];
            const arrow = isClosed ? 'chevron-right' : 'chevron-down'; 
            const opacity = isClosed ? 'opacity-50' : 'opacity-100';
            
            html += `<div onclick="toggleSection('${i.label}')" class="cursor-pointer px-4 pt-6 pb-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider border-t border-slate-800/50 mt-1 flex justify-between items-center hover:text-slate-300 transition select-none ${opacity}">
                        <span>${i.label}</span>
                        <i data-lucide="${arrow}" class="w-3 h-3"></i>
                     </div>`;
        } else {
            if (!state.menuSearch && state.collapsedSections[currentHeader]) return;
            
            const active = state.activeTab === i.id ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800/50';
            html += `<button onclick="state.activeTab='${i.id}'; renderSidebar(); renderMainContent(); toggleMainSidebar(true);" class="nav-item w-full flex items-center px-4 py-2.5 mb-1 transition-all group ${active} rounded-lg">
                        <i data-lucide="${i.icon}" class="w-4 h-4"></i>
                        <span class="ml-3 text-sm font-medium">${i.label}</span>
                     </button>`;
            visibleItems++;
        }
    });

    if(visibleItems === 0 && state.menuSearch) html = '<div class="p-4 text-center text-slate-500 text-xs">No labels found</div>';

    document.getElementById('nav-container').innerHTML = html;
    lucide.createIcons();
    const activeItem = menu.find(x => x.id === state.activeTab);
    if (activeItem) document.getElementById('header-title').innerText = activeItem.label;
}

window.toggleSection = (label) => { state.collapsedSections[label] = !state.collapsedSections[label]; renderSidebar(); }
window.toggleMainSidebar = (forceClose = false) => {
    const s = document.getElementById('sidebar');
    if(forceClose) { s.classList.add('hidden'); } else { s.classList.toggle('hidden'); }
}

// ... (RENDER FUNCTIONS LIKE ViewNewBill, ViewBillPrint KEEP SAME AS ORIGINAL) ...
// ... (Copy ViewNewBill, ViewBillPrint, ViewSearchPage logic from original code here to keep file complete, I will assume you keep them) ...

function renderMainContent() {
    const m = document.getElementById('main-content');
    
    if (state.activeTab === 'new-bill') m.innerHTML = ViewNewBill();
    else if (state.activeTab === 'bill-print') m.innerHTML = ViewBillPrint();
    else if (state.activeTab === 'bill-history') m.innerHTML = ViewBillHistory();
    else if (state.activeTab === 'bill-settings') m.innerHTML = ViewBillSettings();
    
    else if (state.activeTab === 'new-admission') m.innerHTML = ViewNewAdmission();
    else if (state.activeTab === 'update-admission') m.innerHTML = ViewSearchPage('Update Admission');
    else if (state.activeTab === 'update-fee') m.innerHTML = ViewUpdateFeeList();
    else if (state.activeTab === 'send-courier') m.innerHTML = ViewCourier();
    else if (state.activeTab === 'objection') m.innerHTML = ViewSearchPage('Objection');
    else if (state.activeTab === 'result-card') m.innerHTML = ViewSearchPage('Result Card');
    else if (state.activeTab === 'complete-work') m.innerHTML = ViewSearchPage('Complete Work');
    else if (state.activeTab === 'student-history') m.innerHTML = ViewHistoryLogs();
    
    else if (state.activeTab === 'find-student') m.innerHTML = ViewSearchPage('Find Student');
    else if (state.activeTab === 'aiou-student') m.innerHTML = ViewAIOUStudent();
    else if (state.activeTab === 'add-task') m.innerHTML = ViewSearchPage('Add Task');
    else if (state.activeTab === 'tracking') m.innerHTML = ViewTracking();

    if(state.activeTab === 'new-bill') initNewBill();
    if(state.activeTab === 'bill-history') initBillHistory();
    lucide.createIcons();
}

// ==========================================
// COPY THE REST OF VIEW FUNCTIONS FROM OLD FILE HERE 
// (ViewBillPrint, generateBillPreview, ViewSearchPage, renderSearchResult, etc.)
// I am just putting placeholders to keep response concise, but you MUST use the original view functions.
// ==========================================
function ViewBillPrint() { /* ...Original Code... */ 
    const months = [...new Set(billState.bills.map(b=>b.month))].sort().reverse();
    return `<div class="bg-white p-6 rounded-2xl shadow-sm h-full flex flex-col">
        <h2 class="text-xl font-bold mb-4">Generate Bill Print</h2>
        <div class="flex gap-4 mb-4 bg-slate-50 p-4 rounded-xl">
            <div class="flex-1"><label class="label">Month</label><select id="pr-month" class="input bg-white">${mapOptions(months)}</select></div>
            <div class="flex-1"><label class="label">Branch</label><select id="pr-branch" class="input bg-white">${mapOptions(state.settings.branches)}</select></div>
            <div class="flex items-end"><button onclick="generateBillPreview()" class="bg-slate-800 text-white px-6 py-3 rounded-xl font-bold">Show</button></div>
        </div>
        <div id="bill-preview-area" class="flex-1 bg-gray-100 overflow-auto p-4 flex justify-center border rounded-xl"></div>
        <button onclick="printBillDiv()" class="mt-4 bg-indigo-600 text-white w-full py-3 rounded-xl font-bold">Print Bill</button>
    </div>`;
}
window.generateBillPreview = () => { /* ...Original Code... */
    const m = document.getElementById('pr-month').value;
    const b = document.getElementById('pr-branch').value;
    const bill = billState.bills.find(x => x.month === m && x.branch === b);
    const d = document.getElementById('bill-preview-area');
    
    if(!bill) { d.innerHTML = '<p class="text-center text-red-500 p-10 font-bold">No Bill Found</p>'; return; }
    
    // 2-Column Row Logic
    let rows = ''; 
    for(let i=0; i<bill.items.length; i+=2){
        const a = bill.items[i];
        const z = bill.items[i+1];
        rows += `<tr>
            <td>${a.tracking}</td><td>${a.date}</td><td>${a.dest}</td><td class="number">${a.weight}</td><td class="number">${a.amount}</td>
            ${z ? `<td>${z.tracking}</td><td>${z.date}</td><td>${z.dest}</td><td class="number">${z.weight}</td><td class="number">${z.amount}</td>` : '<td>-</td><td>-</td><td>-</td><td>-</td><td>-</td>'}
        </tr>`;
    }

    const [y, mon] = bill.month.split('-');
    const monthDisplay = new Date(y, mon-1).toLocaleString('default', { month: 'long', year: 'numeric' });

    let h = state.settings.billTemplate || DEFAULT_BILL_TEMPLATE;
    h = h.replace(/{{bill.month_display}}/g, monthDisplay)
         .replace(/{{bill.branch}}/g, bill.branch)
         .replace(/{{bill.print_date}}/g, new Date().toLocaleDateString())
         .replace(/{{bill.address}}/g, 'Haveli Lakha')
         .replace(/{{bill.item_count}}/g, bill.items.length)
         .replace(/{{bill.total_formatted}}/g, bill.total)
         .replace(/{{bill.fuel_charges}}/g, "0.00")
         .replace(/{{bill.total_in_words}}/g, 'Rupees ' + bill.total + ' Only')
         .replace(/{{bill.items_rows}}/g, rows);
    
    d.innerHTML = h;
}
function ViewSearchPage(title) { /* ...Original Code... */ return `<div class="bg-white p-6 rounded-2xl shadow-sm h-full flex flex-col">
        <h2 class="text-xl font-bold mb-4 text-slate-800">${title}</h2>
        <div class="flex gap-4 mb-6 border-b pb-6">
            <input id="search-id" class="input" placeholder="Enter Student ID">
            <button onclick="renderSearchResult('${title}')" class="bg-slate-800 text-white px-6 rounded-xl font-bold">Search</button>
        </div>
        <div id="res-area" class="flex-1 overflow-auto"></div>
    </div>`;}
window.renderSearchResult = (title) => { /* ...Original Code... */ 
    const id = document.getElementById('search-id').value;
    const s = state.students.find(x => x.id === id);
    const d = document.getElementById('res-area');
    
    if(!s) { d.innerHTML = `<div class="p-4 bg-rose-50 text-rose-600 font-bold rounded-xl text-center">Student Not Found</div>`; return; }

    let html = '';
    
    if(title === 'Find Student') {
        html = `
        <div class="bg-indigo-50 p-6 rounded-xl border border-indigo-100">
            <div class="flex justify-between items-start mb-4 border-b border-indigo-200 pb-4">
                <div><h1 class="text-2xl font-bold text-indigo-900">${s.name}</h1><p class="text-indigo-600 font-mono">${s.id}</p></div>
                <span class="px-3 py-1 bg-white rounded-lg text-xs font-bold shadow-sm">${s.status || 'Active'}</span>
            </div>
            <div class="grid grid-cols-2 gap-4">
                <div><p class="text-xs font-bold uppercase text-slate-500">Father Name</p><p class="font-bold">${s.fatherName||'-'}</p></div>
                <div><p class="text-xs font-bold uppercase text-slate-500">Phone</p><p class="font-bold">${s.whatsapp||'-'}</p></div>
                <div><p class="text-xs font-bold uppercase text-slate-500">Program</p><p class="font-bold">${s.program}</p></div>
                <div><p class="text-xs font-bold uppercase text-slate-500">Fee Status</p><p class="font-bold ${s.feeStatus==='Paid'?'text-emerald-600':'text-rose-600'}">${s.feeStatus}</p></div>
            </div>
        </div>`;
    }
    else if(title === 'Complete Work') {
        html = `
        <div class="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div class="grid grid-cols-2 gap-6 mb-6">
                <div><p class="text-xs text-slate-500 font-bold uppercase">Student Name</p><p class="font-bold text-lg text-slate-800">${s.name}</p></div>
                <div><p class="text-xs text-slate-500 font-bold uppercase">Program</p><p class="font-bold text-slate-700">${s.program}</p></div>
                <div><p class="text-xs text-slate-500 font-bold uppercase">Department</p><p class="font-bold text-slate-700">${s.department}</p></div>
                <div><p class="text-xs text-slate-500 font-bold uppercase">Current Status</p><span class="px-3 py-1 rounded-full text-xs font-bold ${s.status==='Completed'?'bg-emerald-100 text-emerald-700':'bg-amber-100 text-amber-700'}">${s.status||'Active'}</span></div>
            </div>
            <div class="border-t pt-6 text-center">
                <button onclick="updateStudentData('${s.id}', {status: 'Completed'}); logAction('${s.id}', 'Work Completed', 'All Done')" class="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold shadow hover:bg-emerald-700 transition flex items-center gap-2 mx-auto"><i data-lucide="check-circle" class="w-5 h-5"></i> Mark as Completed</button>
            </div>
        </div>`;
    }
    else if(title === 'Result Card') {
        html = `
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <div class="grid grid-cols-2 gap-6 mb-6">
                <div><p class="text-xs text-slate-500 font-bold uppercase">Student Name</p><p class="font-bold text-lg text-slate-800">${s.name}</p></div>
                <div><p class="text-xs text-slate-500 font-bold uppercase">Father Name</p><p class="font-bold text-slate-700">${s.fatherName || '-'}</p></div>
                <div><p class="text-xs text-slate-500 font-bold uppercase">Phone No</p><p class="font-bold text-slate-700">${s.whatsapp}</p></div>
                <div><p class="text-xs text-slate-500 font-bold uppercase">Program</p><p class="font-bold text-slate-700">${s.program}</p></div>
                <div><p class="text-xs text-slate-500 font-bold uppercase">Department</p><p class="font-bold text-slate-700">${s.department}</p></div>
            </div>
            <div class="border-t border-slate-200 pt-4">
                <h3 class="font-bold text-slate-800 mb-4">Update Result Info</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    ${InputVal('Received Date', 'rc-date', s.resultDate, false, 'date')}
                    ${InputVal('Received By (Name)', 'rc-by', s.resultReceivedBy)}
                    ${InputVal('Receiver Phone', 'rc-phone', s.resultReceiverPhone)}
                    <div class="col-span-2"><label class="label">Note</label><textarea id="rc-note" class="input h-20">${s.resultNote || ''}</textarea></div>
                </div>
                <button onclick="updateStudentData('${s.id}', {resultDate:v('rc-date'), resultReceivedBy:v('rc-by'), resultReceiverPhone:v('rc-phone'), resultNote:v('rc-note')}); logAction('${s.id}', 'Result Card Update', 'Received by '+v('rc-by'))" class="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold mt-4 shadow">Save Result Info</button>
            </div>
        </div>`;
    }
    else if(title === 'Objection') {
        html = `
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <div class="grid grid-cols-2 gap-6 mb-6">
                <div><p class="text-xs text-slate-500 font-bold uppercase">Student Name</p><p class="font-bold text-lg text-slate-800">${s.name}</p></div>
                <div><p class="text-xs text-slate-500 font-bold uppercase">Department</p><p class="font-bold text-slate-700">${s.department}</p></div>
                <div><p class="text-xs text-slate-500 font-bold uppercase">Program</p><p class="font-bold text-slate-700">${s.program}</p></div>
                <div><p class="text-xs text-slate-500 font-bold uppercase">Phone No</p><p class="font-bold text-slate-700">${s.whatsapp}</p></div>
            </div>
            <div class="border-t border-slate-200 pt-4">
                <div class="grid grid-cols-1 gap-4">
                    <div><label class="label text-rose-800">Objection Type</label><select id="obj-type" class="input bg-white">${mapOptions(state.settings.objectionTypes)}</select></div>
                    <div><label class="label text-rose-800">Note</label><textarea id="obj-note" class="input h-24 border-rose-200"></textarea></div>
                </div>
                <button onclick="updateStudentData('${s.id}', {status:'Objection', objectionType:v('obj-type'), objectionNote:v('obj-note')}); logAction('${s.id}', 'Objection Raised', v('obj-type')+' - '+v('obj-note'));" class="w-full bg-rose-600 text-white py-3 rounded-xl font-bold mt-4 hover:bg-rose-700">Submit Objection</button>
            </div>
        </div>`;
    }
    else if(title === 'Update Admission') {
        html = `
        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <div class="grid grid-cols-2 gap-6 mb-6">
                <div><p class="text-xs text-slate-500 font-bold uppercase">Student Name</p><p class="font-bold text-lg text-slate-800">${s.name}</p></div>
                <div><p class="text-xs text-slate-500 font-bold uppercase">Father Name</p><p class="font-bold text-slate-700">${s.fatherName || '-'}</p></div>
                <div><p class="text-xs text-slate-500 font-bold uppercase">Department</p><p class="font-bold text-slate-700">${s.department}</p></div>
                <div><p class="text-xs text-slate-500 font-bold uppercase">Program</p><p class="font-bold text-slate-700">${s.program}</p></div>
                <div><p class="text-xs text-slate-500 font-bold uppercase">Phone No</p><p class="font-bold text-slate-700">${s.whatsapp}</p></div>
                <div><p class="text-xs text-slate-500 font-bold uppercase">Form No</p><p class="font-bold text-slate-700">${s.formNo || '-'}</p></div>
            </div>
            <div class="border-t border-slate-200 pt-4">
                <p class="text-xs text-indigo-600 font-bold uppercase mb-1">Work By (Last)</p>
                <p class="font-mono font-bold text-lg text-indigo-900 mb-4 bg-indigo-50 p-2 rounded border border-indigo-100 inline-block">${s.workBy || 'Not Assigned'}</p>
                <div class="grid grid-cols-1 gap-4">
                    <div><label class="label">New Work</label><select id="u-new-work" class="input bg-white">${mapOptions(state.settings.workByList)}</select></div>
                    <div><label class="label">Note</label><textarea id="u-note" class="input h-24">${s.note || ''}</textarea></div>
                </div>
                <button onclick="updateStudentData('${s.id}', {workBy:v('u-new-work'), note:v('u-note')})" class="w-full bg-slate-800 text-white py-3 rounded-xl font-bold mt-4 hover:bg-slate-900 transition">Update Work & Note</button>
            </div>
        </div>`;
    }
    else if(title === 'Add Task') {
        html = `<div class="bg-indigo-50 p-6 rounded-xl border border-indigo-100"><label class="label text-indigo-800">Task</label><select id="t-s" class="input bg-white border-indigo-200">${mapOptions(state.settings.taskList)}</select><label class="label mt-4 text-indigo-800">Note</label><textarea id="t-n" class="input h-20 border-indigo-200"></textarea><button onclick="logAction('${s.id}', v('t-s'), v('t-n')); showToast('Task Added')" class="mt-4 bg-indigo-600 text-white w-full py-3 rounded-xl font-bold">Add Task</button></div>`;
    }
    d.innerHTML = html;
}
function ViewNewAdmission() { /* ...Original Code... */ 
    return `<div class="bg-white p-8 rounded-2xl shadow-sm max-w-4xl mx-auto">
        <h2 class="font-bold text-xl mb-6 text-slate-800 border-b pb-2">New Admission Form</h2>
        <form onsubmit="event.preventDefault(); subAdm(this);" class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${InputVal('Student ID', 'studentId', '', true)} ${InputVal('Full Name', 'name', '', true)}
            ${InputVal('Father Name', 'fatherName')} ${InputVal('Phone', 'whatsapp')}
            ${InputVal('Address', 'address')} 
            ${InputVal('Form No', 'formNo')} ${InputVal('Challan No', 'challanNo')}
            <div><label class="label">Department</label><select name="department" class="input bg-white">${mapOptions(state.settings.departments)}</select></div>
            <div><label class="label">Program</label><select name="program" class="input bg-white">${mapOptions(state.settings.programs)}</select></div>
            <div><label class="label">Work By</label><select name="workBy" class="input bg-white">${mapOptions(state.settings.workByList)}</select></div>
            <div class="col-span-full bg-slate-50 p-4 rounded-xl border border-slate-200 mt-2"><div class="grid grid-cols-2 gap-4">${InputVal('Total Fee', 'totalFee', '', false, 'number')}<div><label class="label">Fee Status</label><select name="feeStatus" onchange="toggleBankInfo(this)" class="input bg-white"><option value="Unpaid">Unpaid</option><option value="Paid">Paid</option></select></div></div><div id="bank-info" class="hidden grid grid-cols-3 gap-4 mt-4 pt-2 border-t"><div><label class="label">Bank</label><select name="bankName" class="input bg-white">${mapOptions(state.settings.banks)}</select></div>${InputVal('TID', 'tid')} ${InputVal('Paid Date', 'paidDate', '', false, 'date')}</div></div>
            <div class="col-span-full"><label class="label">Note</label><textarea name="note" class="input h-20"></textarea></div>
            <button class="col-span-full bg-indigo-600 text-white py-3 rounded-xl font-bold shadow hover:bg-indigo-700">Submit Admission</button>
        </form>
    </div>`;
}
window.toggleBankInfo = (el) => { document.getElementById('bank-info').classList.toggle('hidden', el.value !== 'Paid'); }
function ViewCourier() { /* ...Original Code... */ 
    return `<div class="bg-white p-6 rounded-2xl shadow-sm h-full flex flex-col">
        <h2 class="text-xl font-bold mb-6 text-slate-800">Send Courier (List & Export)</h2>
        <div class="grid grid-cols-3 gap-4 mb-6 bg-slate-50 p-4 rounded-xl border"><div><label class="label">Courier Service</label><select id="lc-service" class="input bg-white">${mapOptions(state.settings.couriers)}</select></div><div><label class="label">Tracking No</label><input id="lc-tracking" class="input"></div><div><label class="label">Date</label><input type="date" id="lc-date" class="input" value="${new Date().toISOString().split('T')[0]}"></div></div>
        <div class="flex gap-4 mb-6 items-end"><div class="flex-1"><label class="label">ADD Student ID</label><input id="lc-sid" class="input" placeholder="Enter ID"></div><button onclick="addToCourierList()" class="bg-slate-800 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-900">Add to List</button></div>
        <div class="flex-1 overflow-auto border rounded-xl mb-4"><table class="w-full text-sm text-left"><thead class="bg-slate-100 font-bold text-slate-500 sticky top-0"><tr><th class="p-3">Student Name</th><th class="p-3">Father Name</th><th class="p-3">Form No</th><th class="p-3">Challan No</th><th class="p-3">Status</th><th class="p-3">Action</th></tr></thead><tbody id="lc-rows" class="bg-white divide-y">${state.courierList.length===0?'<tr><td colspan="6" class="p-4 text-center text-slate-400">No students added.</td></tr>':state.courierList.map((s,i)=>`<tr><td class="p-3 font-bold">${s.name}</td><td class="p-3">${s.fatherName||'-'}</td><td class="p-3">${s.formNo||'-'}</td><td class="p-3">${s.challanNo||'-'}</td><td class="p-3"><span class="bg-emerald-100 text-emerald-700 px-2 py-1 rounded text-xs font-bold">Dispatching</span></td><td class="p-3"><button onclick="removeFromCourierList(${i})" class="text-rose-500"><i data-lucide="trash-2" class="w-4 h-4"></i></button></td></tr>`).join('')}</tbody></table></div>
        <div class="flex justify-end gap-4"><button onclick="exportCourierList()" class="bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold shadow">Export Excel</button></div>
    </div>`;
}
window.addToCourierList = () => { /* ...Original Code... */ 
    const id = document.getElementById('lc-sid').value; const s = state.students.find(x => x.id === id);
    if (!s) return showToast('Student Not Found', 'error');
    if (state.courierList.some(x => x.id === id)) return showToast('Already in list', 'error');
    state.courierList.push(s); renderMainContent();
}
window.removeFromCourierList = (index) => { state.courierList.splice(index, 1); renderMainContent(); }
window.exportCourierList = () => { /* ...Original Code... */ 
    if(state.courierList.length === 0) return showToast('List is empty', 'error');
    const c=document.getElementById('lc-service').value, t=document.getElementById('lc-tracking').value, d=document.getElementById('lc-date').value;
    const data = state.courierList.map(s => ({ 'Student Name': s.name, 'Father Name': s.fatherName || '', 'Form No': s.formNo || '', 'Challan No': s.challanNo || '', 'Dispatch Info': `${c} - ${t} (${d})`, 'Status': 'Dispatched' }));
    const ws = XLSX.utils.json_to_sheet(data); const wb = XLSX.utils.book_new(); XLSX.utils.book_append_sheet(wb, ws, "Courier List"); XLSX.writeFile(wb, `Courier_List_${d}.xlsx`);
    state.courierList.forEach(s => logAction(s.id, 'Courier Sent', `${c} - ${t}`)); showToast('Excel Downloaded'); state.courierList = []; renderMainContent();
}
function ViewUpdateFeeList() { /* ...Original Code... */ 
    const paid = state.students.filter(s => s.feeStatus === 'Paid');
    const unpaid = state.students.filter(s => s.feeStatus !== 'Paid');
    return `<div class="bg-white p-6 rounded-2xl shadow-sm h-full flex flex-col overflow-hidden"><h2 class="text-xl font-bold mb-6 text-slate-800">Update Fee (Grouped)</h2><div class="flex-1 overflow-auto custom-scrollbar pr-2">
        <div class="mb-8"><h3 class="font-bold text-rose-700 bg-rose-50 p-3 rounded-lg mb-3 border border-rose-100 flex justify-between"><span>Unpaid Students</span> <span>${unpaid.length}</span></h3><div class="space-y-2">${unpaid.map(s => `<div class="flex justify-between items-center p-3 border rounded-xl hover:bg-slate-50"><div><p class="font-bold">${s.name}</p><p class="text-xs text-slate-500">ID: ${s.id} | Fee: ${s.totalFee}</p></div><button onclick="openFeeModal('${s.id}')" class="bg-indigo-600 text-white px-4 py-1 rounded text-xs font-bold">Update</button></div>`).join('')}</div></div>
        <div><h3 class="font-bold text-emerald-700 bg-emerald-50 p-3 rounded-lg mb-3 border border-emerald-100 flex justify-between"><span>Paid Students</span> <span>${paid.length}</span></h3><div class="space-y-2">${paid.map(s => `<div class="flex justify-between items-center p-3 border rounded-xl bg-slate-50"><div><p class="font-bold text-slate-600">${s.name}</p><p class="text-xs text-slate-400">ID: ${s.id}</p></div><span class="text-emerald-600 font-bold text-xs">Paid</span></div>`).join('')}</div></div>
    </div></div>`;
}
function ViewTracking(){ /* ...Original Code... */ return`<div class="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 h-full flex flex-col"><h2 class="text-xl font-bold mb-6">Student ID sa Complete Status Show</h2><div class="flex gap-4 mb-6"><input id="trk-id" class="input" placeholder="Enter Student ID"><button onclick="trackStudent()" class="bg-indigo-600 text-white px-8 rounded-xl font-bold">Track</button></div><div id="track-res" class="flex-1 bg-slate-50 rounded-xl p-8 border border-slate-200 overflow-auto hidden"></div></div>`;}
window.trackStudent = () => { /* ...Original Code... */ 
    const id = document.getElementById('trk-id').value; const s = state.students.find(x => x.id === id); const d = document.getElementById('track-res'); d.classList.remove('hidden');
    if(!s) { d.innerHTML = '<div class="text-center text-rose-500 font-bold text-lg">Student Not Found</div>'; return; }
    d.innerHTML = `<div class="flex justify-between items-start border-b border-slate-200 pb-6 mb-6"><div><h1 class="text-3xl font-bold text-slate-800">${s.name}</h1><p class="font-mono text-slate-500 mt-1">ID: ${s.id}</p></div><span class="px-4 py-2 rounded-lg font-bold text-white ${s.status==='Active'?'bg-emerald-500':'bg-slate-500'}">${s.status||'Active'}</span></div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"><div class="p-5 bg-white rounded-xl border shadow-sm"><p class="text-xs font-bold text-slate-400 uppercase">Program</p><p class="font-bold text-lg">${s.program}</p></div><div class="p-5 bg-white rounded-xl border shadow-sm"><p class="text-xs font-bold text-slate-400 uppercase">Fee Status</p><p class="font-bold text-lg ${s.feeStatus==='Paid'?'text-emerald-600':'text-rose-600'}">${s.feeStatus}</p></div><div class="p-5 bg-white rounded-xl border shadow-sm"><p class="text-xs font-bold text-slate-400 uppercase">Result</p><p class="font-bold text-lg">${s.resultStatus||'Pending'}</p></div></div>
    <h3 class="font-bold text-slate-700 mb-4">Activity Timeline</h3><div class="bg-white rounded-xl border overflow-hidden"><table class="w-full text-sm text-left"><thead class="bg-slate-50 text-slate-500"><tr><th class="p-4">Action</th><th class="p-4">Details</th><th class="p-4">Date</th></tr></thead><tbody class="divide-y divide-slate-100">${(s.history||[]).map(h=>`<tr><td class="p-4 font-bold text-slate-700">${h.action}</td><td class="p-4 text-slate-600">${h.details}</td><td class="p-4 text-slate-400 text-xs font-mono">${h.date}</td></tr>`).join('')}</tbody></table></div>`;
}
function ViewNewBill(){ return`<div class="bg-white p-6 rounded-2xl shadow-sm h-full flex flex-col"><h2 class="text-xl font-bold mb-4 flex items-center gap-2"><i data-lucide="plus-square" class="text-indigo-600"></i> New Bill</h2><div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4"><div><label class="label">Month</label><input type="month" id="nb-month" class="input bg-white"></div><div><label class="label">Branch</label><select id="nb-branch" class="input bg-white">${mapOptions(state.settings.branches)}</select></div><div class="flex items-end"><button onclick="addBillRow()" class="w-full bg-indigo-50 text-indigo-700 font-bold py-3 rounded-xl border border-indigo-200 hover:bg-indigo-100">+ Add Row</button></div></div><div class="flex-1 overflow-auto border rounded-xl mb-4"><table class="w-full text-sm text-left"><thead class="bg-slate-100 font-bold text-slate-500 sticky top-0"><tr><th class="p-3">Date</th><th class="p-3">Track #</th><th class="p-3">Dest</th><th class="p-3">Type</th><th class="p-3 text-right">Weight</th><th class="p-3 text-right">Price</th><th class="p-3"></th></tr></thead><tbody id="nb-rows" class="bg-white divide-y"></tbody></table></div><div class="flex justify-between items-center bg-slate-50 p-4 rounded-xl"><div class="text-lg font-bold text-slate-700">Total: <span id="nb-total" class="text-indigo-600">0.00</span></div><button onclick="saveBill()" class="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold shadow hover:bg-indigo-700">Generate & Save</button></div></div>`;}
function ViewBillHistory(){return`<div class="bg-white p-6 rounded-2xl shadow-sm h-full flex flex-col"><div class="flex justify-between items-center mb-4"><h2 class="text-xl font-bold">Bill History</h2><span class="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-bold">Last Month Auto-Show</span></div><div class="flex-1 overflow-auto"><table class="w-full text-sm"><thead class="bg-slate-50 font-bold text-left"><tr><th class="p-3">Month</th><th class="p-3">Branch</th><th class="p-3">Total</th><th class="p-3">Items</th></tr></thead><tbody id="hist-rows"></tbody></table></div></div>`;}
function ViewBillSettings(){return`<div class="bg-white p-6 rounded-2xl shadow-sm h-full overflow-auto"><h2 class="text-xl font-bold mb-6">Billing Settings</h2><div class="grid grid-cols-1 md:grid-cols-2 gap-6"><div class="p-4 border rounded-xl bg-slate-50"><label class="label text-indigo-600">Price Update</label><div class="flex gap-4 mt-2"><div class="flex-1"><label class="text-xs">Doc Rate</label><input id="rate-doc" type="number" value="${billState.settings.rates.Document}" class="input h-10"></div><div class="flex-1"><label class="text-xs">Par Rate</label><input id="rate-par" type="number" value="${billState.settings.rates.Parcel}" class="input h-10"></div></div></div>${ConfigBox('Branch Update','branches')}${ConfigBox('Destinations','destinations')}${ConfigBox('Couriers','couriers')}${ConfigBox('Objection Types','objectionTypes')}<div class="col-span-full"><label class="label">Print Template (HTML)</label><textarea id="conf-billTemplate" class="input h-32 font-mono text-xs">${state.settings.billTemplate}</textarea></div></div><button onclick="saveSettings()" class="mt-6 bg-slate-800 text-white w-full py-3 rounded-xl font-bold shadow hover:bg-slate-900">Save Settings</button></div>`;}
function ViewAIOUStudent(){ return`<div class="bg-white p-8 rounded-2xl shadow-sm max-w-2xl mx-auto border border-slate-200"><h2 class="font-bold text-xl mb-6">AIOU Registration</h2><div class="grid grid-cols-2 gap-6">${InputVal('Student Name','ai-name')} ${InputVal('Student ID','ai-id')} ${InputVal('Password','ai-pass')} ${InputVal('Phone','ai-phone')} <div class="col-span-full"><label class="label">Program</label><select id="ai-prog" class="input bg-white">${mapOptions(state.settings.programs)}</select></div><button onclick="saveAIOU()" class="col-span-full btn-gradient py-3 rounded-xl text-white font-bold mt-2">Save</button></div></div>`;}
function ViewHistoryLogs(){return`<div class="bg-white p-6 rounded-2xl h-full overflow-auto"><h2 class="text-xl font-bold mb-4">Logs</h2><table class="w-full text-sm"><thead class="bg-slate-100"><tr><th class="p-3">Name</th><th>Action</th><th>Detail</th><th>Time</th></tr></thead><tbody>${state.students.flatMap(s=>(s.history||[]).map(h=>`<tr><td class="p-3 font-bold">${s.name}</td><td>${h.action}</td><td>${h.details}</td><td class="text-xs">${h.date}</td></tr>`)).join('')}</tbody></table></div>`;}

// HELPERS (UNCHANGED)
function InputVal(l,n,v='',req=false,type='text'){return`<div><label class="label">${l}</label><input name="${n}" id="${n}" value="${v||''}" type="${type}" class="input" ${req?'required':''}></div>`;}
function ConfigBox(l,k){return`<div class="p-4 border rounded-xl bg-slate-50"><label class="label">${l}</label><textarea id="conf-${k}" class="input h-20">${(state.settings[k]||[]).join(',')}</textarea></div>`;}
function mapOptions(a,s){return(a||[]).map(o=>`<option ${o===s?'selected':''}>${o}</option>`).join('');}
window.v=(id)=>document.getElementById(id).value;


// --- UPDATED DATA SAVING LOGIC (HYBRID) ---

window.updateStudentData = async(id, u) => {
    const s = state.students.find(x => x.id === id); 
    if(s) { 
        Object.assign(s, u); 
        
        // 1. Save to Local Storage (Immediately)
        localStorage.setItem(LOCAL_STUDENTS_KEY, JSON.stringify(state.students));
        
        // 2. Try Save to Cloud (If Online)
        if(navigator.onLine && supabase) {
            setStatusUploading();
            await supabase.from('students').upsert({ student_id: id, data: s });
            handleConnectionChange(); // Revert to "Synced"
            showToast('Updated & Synced');
        } else {
            showToast('Saved Locally (Offline)', 'success');
        }
        
        renderMainContent(); 
    }
}

window.saveSettings = async() => {
    const ids=['branches','couriers','workByList','taskList','destinations','objectionTypes']; 
    ids.forEach(k=>{state.settings[k]=document.getElementById(`conf-${k}`).value.split(',')}); 
    state.settings.billTemplate=document.getElementById('conf-billTemplate').value; 
    state.settings.rates = { Document: document.getElementById('rate-doc').value, Parcel: document.getElementById('rate-par').value }; 
    
    // 1. Save Local
    localStorage.setItem(LOCAL_SETTINGS_KEY, JSON.stringify(state.settings));

    // 2. Save Cloud
    if(navigator.onLine && supabase) {
        setStatusUploading();
        await supabase.from('settings').upsert({id:'global_config', config:state.settings}); 
        handleConnectionChange();
        showToast('Settings Synced');
    } else {
        showToast('Settings Saved Locally');
    }
}

function subAdm(f){
    const d=Object.fromEntries(new FormData(f).entries()); 
    if(d.feeStatus==='Paid') d.paymentData={bank:d.bankName,tid:d.tid,date:d.paidDate}; 
    const s={id:d.studentId,...d,status:'Active'}; 
    
    state.students.push(s);
    
    // 1. Save Local
    localStorage.setItem(LOCAL_STUDENTS_KEY, JSON.stringify(state.students));

    // 2. Save Cloud
    if(navigator.onLine && supabase) {
        setStatusUploading();
        supabase.from('students').upsert({student_id:s.id, data:s})
            .then(() => { handleConnectionChange(); });
        showToast('Saved & Synced'); 
    } else {
        showToast('Saved Locally (Offline)');
    }
    
    f.reset();
}

window.saveAIOU = () => {
    const d={id:v('ai-id'),name:v('ai-name'),password:v('ai-pass'),phone:v('ai-phone'),program:v('ai-prog'),type:'AIOU',status:'Active'}; 
    if(!d.id)return showToast('ID required','error'); 
    
    state.students.push(d);
    
    // 1. Save Local
    localStorage.setItem(LOCAL_STUDENTS_KEY, JSON.stringify(state.students));

    // 2. Save Cloud
    if(navigator.onLine && supabase) {
        setStatusUploading();
        supabase.from('students').upsert({student_id:d.id, data:d})
            .then(() => { handleConnectionChange(); });
        showToast('AIOU Synced');
    } else {
        showToast('AIOU Saved Locally');
    }
}

// --- OTHER HELPERS ---
window.logAction=(id,a,d)=>{const s=state.students.find(x=>x.id===id); if(s){ if(!s.history)s.history=[]; s.history.unshift({action:a,details:d,date:new Date().toLocaleString()}); updateStudentData(id,{history:s.history}); }}
function showToast(m,t='success'){const d=document.createElement('div'); d.className=`px-6 py-3 rounded-xl text-white shadow-lg transform transition-all translate-y-5 opacity-0 ${t==='error'?'bg-rose-500':'bg-emerald-600'} flex items-center gap-2 font-bold`; d.innerHTML=`${t==='error'?'<i data-lucide="alert-circle" class="w-5 h-5"></i>':'<i data-lucide="check-circle" class="w-5 h-5"></i>'} ${m}`; document.getElementById('toast-container').appendChild(d); requestAnimationFrame(()=>{d.classList.remove('translate-y-5','opacity-0')}); setTimeout(()=>{d.classList.add('opacity-0');setTimeout(()=>d.remove(),500)},3000); if(window.lucide) lucide.createIcons();}
window.addBillRow=()=>{const tr=document.createElement('tr'); const t=BigInt(billState.settings.lastTrackingNumber)+1n; billState.settings.lastTrackingNumber=t.toString(); tr.innerHTML=`<td class="p-2"><input type="date" value="${new Date().toISOString().split('T')[0]}" class="input p-1 text-xs"></td><td class="p-2"><input value="${t}" class="input p-1 text-xs"></td><td class="p-2"><select class="input p-1 text-xs bg-white">${mapOptions(state.settings.destinations)}</select></td><td class="p-2"><select onchange="calc(this)" class="type-sel input p-1 text-xs bg-white"><option>Document</option><option>Parcel</option></select></td><td class="p-2"><input type="number" value="0.5" class="input p-1 text-xs w-16" oninput="calc(this)"></td><td class="p-2"><input readonly value="0" class="price input p-1 text-xs w-16 bg-slate-50"></td><td class="p-2"><button onclick="this.closest('tr').remove();calcTotal()" class="text-red-500 p-1 hover:bg-red-50 rounded"><i data-lucide="trash-2" class="w-4 h-4"></i></button></td>`; document.getElementById('nb-rows').appendChild(tr); if(window.lucide) lucide.createIcons(); calc(tr.querySelector('input'));}
window.calc=(e)=>{const r=e.closest('tr'); const w=parseFloat(r.querySelector('input[type=number]').value)||0; const type=r.querySelector('.type-sel').value; const rate = billState.settings.rates[type] || 0; r.querySelector('.price').value=(w*rate).toFixed(2); let t=0; document.querySelectorAll('.price').forEach(i=>t+=parseFloat(i.value)||0); document.getElementById('nb-total').innerText=t.toFixed(2);}
window.saveBill=()=>{const items=[]; let t=0; document.querySelectorAll('#nb-rows tr').forEach(r=>{const p=parseFloat(r.querySelector('.price').value)||0; t+=p; items.push({date:r.cells[0].children[0].value, tracking:r.cells[1].children[0].value, dest:r.cells[2].children[0].value, type:r.cells[3].children[0].value, weight:r.cells[4].children[0].value, amount:p});}); billState.bills.push({id:'B'+Date.now(), month:document.getElementById('nb-month').value, branch:document.getElementById('nb-branch').value, total:t.toFixed(2), items:items}); saveBillData(); showToast('Bill Saved');}
window.printBillDiv = () => { const c=document.getElementById('bill-preview-area').innerHTML; const w=window.open('','','width=900,height=700'); w.document.write('<html><body>'+c+'</body></html>'); w.document.close(); w.print(); }
function loadBillData(){const d=localStorage.getItem(BILL_DB_KEY); if(d) try{const p=JSON.parse(d); billState.settings={...billState.settings,...p.settings}; billState.bills=p.bills||[];}catch{}}
function saveBillData(){localStorage.setItem(BILL_DB_KEY,JSON.stringify(billState))}
window.openFeeModal=(id)=>{document.getElementById('pay-id').value=id; document.getElementById('pay-bank').innerHTML=mapOptions(state.settings.banks); document.getElementById('fee-modal').classList.remove('hidden');}
window.closeFeeModal=()=>document.getElementById('fee-modal').classList.add('hidden');
window.confirmFeePayment=()=>{const id=document.getElementById('pay-id').value; updateStudentData(id,{feeStatus:'Paid', paymentData:{bank:document.getElementById('pay-bank').value, tid:document.getElementById('pay-tid').value, date:document.getElementById('pay-date').value}}); closeFeeModal();}
function initNewBill(){document.getElementById('nb-month').value=new Date().toISOString().substring(0,7); if(!document.getElementById('nb-rows').innerHTML)addBillRow();}
function initBillHistory(){const now=new Date(); now.setMonth(now.getMonth()-1); const lmStr=now.toISOString().substring(0,7); const filtered=billState.bills.filter(b=>b.month>=lmStr); const display=filtered.length>0?filtered:billState.bills; const rows=display.reverse().map(b=>`<tr class="hover:bg-slate-50"><td class="p-3">${b.month}</td><td>${b.branch}</td><td class="font-bold">${b.total}</td><td>${b.items.length}</td></tr>`).join(''); document.getElementById('hist-rows').innerHTML=rows;}