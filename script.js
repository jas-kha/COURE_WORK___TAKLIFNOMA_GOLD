/**
 * Application Logic & Interface State Machine
 */

// 1. Dynamic Forms Configuration Data Structure
const eventConfig = {
    toy: [
        { id: 'kuyov', label: 'Kuyov ismi', type: 'text' },
        { id: 'kelin', label: 'Kelin ismi', type: 'text' },
        { id: 'oila', label: 'Oila/sulola nomi (Masalan: Abdullayevlar)', type: 'text' },
        { id: 'sana', label: 'Tadbir sanasi', type: 'date' },
        { id: 'vaqt', label: 'Boshlanish vaqti', type: 'time' },
        { id: 'toyxona', label: 'To‘yxona nomi', type: 'text' },
        { id: 'manzil', label: 'To‘liq manzil', type: 'text' }
    ],
    tugilganKun: [
        { id: 'ism', label: 'Tug‘ilgan kun egasi ismi', type: 'text' },
        { id: 'yosh', label: 'Necha yosh?', type: 'number' },
        { id: 'sana', label: 'Sana', type: 'date' },
        { id: 'vaqt', label: 'Boshlanish vaqti', type: 'time' },
        { id: 'joy', label: 'O‘tkazilish joyi (Manzil)', type: 'text' }
    ],
    bitiruv: [
        { id: 'talaba', label: 'Talaba yoki bitiruvchi ismi', type: 'text' },
        { id: 'oquvJoyi', label: 'O‘quv dargohi nomi', type: 'text' },
        { id: 'sana', label: 'Sana', type: 'date' },
        { id: 'vaqt', label: 'Vaqt', type: 'time' },
        { id: 'joy', label: 'Tadbir o‘tish markazi yoki joyi', type: 'text' }
    ],
    uchrashuv: [
        { id: 'tadbir', label: 'Tadbir yoki uchrashuv nomi', type: 'text' },
        { id: 'sana', label: 'Sana', type: 'date' },
        { id: 'vaqt', label: 'Vaqt', type: 'time' },
        { id: 'joy', label: 'Manzil / Joy', type: 'text' }
    ]
};

// Array to hold localized months
const uzbekMonths = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr'];

// Array for keeping saved local state instances
let savedCards = [];

// 2. Main Setup Logic
window.onload = () => {
    buildForm();
};

function changeEventType() {
    buildForm();
}

function buildForm() {
    const type = document.getElementById('eventType').value;
    const fields = eventConfig[type];
    const formContainer = document.getElementById('dynamicForm');

    // Generating inputs dynamically based on user selection
    const formHtml = fields.map(f => `
        <div class="input-group">
            <label for="${f.id}">${f.label}</label>
            <input type="${f.type}" id="${f.id}" placeholder="${f.label}ni kiriting" oninput="updatePreview()">
        </div>
    `).join('');

    formContainer.innerHTML = formHtml;
    updatePreview(); // Trigger initial template population
}

function getFormData() {
    const type = document.getElementById('eventType').value;
    const fields = eventConfig[type];
    let data = {};
    fields.forEach(f => {
        const el = document.getElementById(f.id);
        data[f.id] = el ? el.value : '';
    });
    return data;
}

function parseDate(dateStr) {
    if (!dateStr) return { day: '00', month: 'OY', year: '0000' };
    const d = new Date(dateStr);
    return {
        day: d.getDate().toString().padStart(2, '0'),
        month: uzbekMonths[d.getMonth()],
        year: d.getFullYear()
    };
}

// 3. Card Template Engine
function getTemplate(type, data) {
    const { day, month } = parseDate(data.sana);

    if (type === 'toy') {
        const kuyov = data.kuyov || 'Kuyov';
        const kelin = data.kelin || 'Kelin';
        const oila = data.oila ? `${data.oila} oilasi` : '________ oilasi';
        
        return `
            <div class="card-inner">
                <div class="bism">Assalomu alaykum!</div>
                <div class="main-text">
                    Sizni aziz farzandlarimiz<br>
                    <span class="names-highlight">${kuyov} va ${kelin}</span>
                    larning nikoh to‘ylari munosabati bilan yoziladigan<br>
                    dasturxonimizga lutfan taklif etamiz!
                </div>
                <div class="family-text">${oila}</div>
                <div class="date-block">
                    <div class="month">${month}</div>
                    <div class="day">${day}</div>
                    <div class="time">${data.vaqt || '00:00'}</div>
                </div>
                <div class="location-text">
                    <strong>Manzil:</strong> ${data.toyxona || '...'}, ${data.manzil || '...'}
                </div>
            </div>
        `;
    }

    if (type === 'tugilganKun') {
        const ism = data.ism || 'Ism';
        const yosh = data.yosh || '__';
        
        return `
            <div class="card-inner tk-theme">
                <div class="bism">Assalomu alaykum!</div>
                <div class="main-text">
                    <strong>${ism}</strong> sizni o‘zining <strong>${yosh}</strong> yoshga to‘lishi munosabati bilan bo‘lib o‘tadigan tantanali tug‘ilgan kun bazmiga taklif etadi.
                    <br><br>Ushbu quvonchli kunda sizni davramizda ko‘rishdan mamnun bo‘lamiz! <br><br>🎉 🎂 🎈
                </div>
                <div class="date-block">
                    <div class="month">${month}</div>
                    <div class="day">${day}</div>
                    <div class="time">${data.vaqt || '00:00'}</div>
                </div>
                <div class="location-text">
                    <strong>Manzil:</strong> ${data.joy || '...'}
                </div>
            </div>
        `;
    }

    if (type === 'bitiruv') {
        const talaba = data.talaba || 'Talaba ismi';
        const oquvJoyi = data.oquvJoyi || 'O‘quv dargohi';
        
        return `
            <div class="card-inner bitiruv-theme">
                <div class="bism">Assalomu alaykum!</div>
                <div class="main-text formal">
                    Sizni <strong>${talaba}</strong>ning<br>
                    <i>${oquvJoyi}</i>ni muvaffaqiyatli tamomlagani munosabati bilan tashkil etilgan bitiruv kechasiga bag'ishlangan tantanali marosimga taklif etamiz.<br>
                    <br>Sizning tashrifingiz biz uchun sharaf!
                </div>
                <div class="date-block">
                    <div class="month">${month}</div>
                    <div class="day">${day}</div>
                    <div class="time">${data.vaqt || '00:00'}</div>
                </div>
                <div class="location-text">
                    <strong>Tadbir joyi:</strong> ${data.joy || '...'}
                </div>
            </div>
        `;
    }

    if (type === 'uchrashuv') {
        const tadbir = data.tadbir || 'Tadbir nomi';
        
        return `
            <div class="card-inner uchrashuv-theme">
                <div class="bism">Assalomu alaykum biznes hamkor!</div>
                <div class="main-text professional">
                    Sizni munosib hurmat bilan<br>
                    <strong>«${tadbir}»</strong><br>
                    mavzusida bo'lib o'tadigan rasmiy uchrashuvga taklif etamiz.<br><br>
                    Ushbu tadbirda sizning ishtirokingiz muhim ahamiyatga ega.
                </div>
                <div class="date-block">
                    <div class="month">${month}</div>
                    <div class="day">${day}</div>
                    <div class="time">${data.vaqt || '00:00'}</div>
                </div>
                <div class="location-text">
                    <strong>Manzil:</strong> ${data.joy || '...'}
                </div>
            </div>
        `;
    }
}

function updatePreview() {
    const type = document.getElementById('eventType').value;
    const data = getFormData();
    const html = getTemplate(type, data);
    document.getElementById('cardPreview').innerHTML = html;
}

// 4. Download and Export Action
function downloadCard() {
    const cardElement = document.getElementById('cardPreview');
    const btn = document.querySelector('.btn-download');
    
    // UI feedback tweak
    const originalText = btn.innerHTML;
    btn.innerHTML = '⏳ Yuklanmoqda...';

    // Rely on html2canvas loaded from CDN in app.html
    html2canvas(cardElement, { 
        scale: 2, 
        useCORS: true,
        backgroundColor: '#fffffb' // Setting strict base BG to avoid transparency 
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = 'Taklifnoma.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
        
        btn.innerHTML = originalText;
    }).catch(err => {
        alert("Xatolik yuz berdi. Iltimos qayta urinib ko'ring.");
        btn.innerHTML = originalText;
        console.error(err);
    });
}

// 5. Saving Locally for session
function saveCard() {
    const type = document.getElementById('eventType').value;
    const data = getFormData();
    const cardElement = document.getElementById('cardPreview');
    const btn = document.querySelector('.btn-save');
    
    const originalText = btn.innerHTML;
    btn.innerHTML = '⏳ Saqlanmoqda...';

    html2canvas(cardElement, { scale: 0.5, backgroundColor: '#fffffb' }).then(canvas => {
        savedCards.push({
            id: Date.now(),
            type: type,
            data: data,
            thumbnail: canvas.toDataURL('image/png')
        });
        
        renderSavedCards();
        btn.innerHTML = '✅ Saqlandi';
        setTimeout(() => btn.innerHTML = originalText, 2000);
        
        // Auto scroll to view the new saved item
        document.getElementById('savedSection').scrollIntoView({ behavior: 'smooth' });
    });
}

function renderSavedCards() {
    const grid = document.getElementById('savedCardsGrid');
    if (savedCards.length === 0) {
        grid.innerHTML = '<p class="empty-state">Hali hech qanday taklifnoma saqlanmagan.</p>';
        return;
    }

    grid.innerHTML = savedCards.map(item => `
        <div class="saved-card-item">
            <img src="${item.thumbnail}" alt="Thumbnail">
            <div class="info">
                <h3>${formatEventType(item.type)}</h3>
                <p>Sana: ${item.data.sana || '...'} | ${item.data.vaqt || '...'}</p>
            </div>
        </div>
    `).join('');
}

function formatEventType(type) {
    const map = {
        toy: "💍 Nikoh To‘yi",
        tugilganKun: "🎂 Tug‘ilgan kun",
        bitiruv: "🎓 Bitiruv kechasi",
        uchrashuv: "🏢 Uchrashuv"
    };
    return map[type] || type;
}
