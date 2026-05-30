// Модуль "advanced-lessons" - дополнительные уроки для школы интернета

const advancedLessons = {
    7: {
        title: "🎥 Урок 7: Как пользоваться YouTube",
        content: `
            <div class="lesson-body">
                <h3>YouTube — видео для всех</h3>
                <p>YouTube — это сайт с миллионами видео. Там можно найти: рецепты, новости, фильмы, обучающие ролики.</p>
                <h3>Как найти видео</h3>
                <ol>
                    <li>Зайдите на youtube.com</li>
                    <li>Вверху есть строка поиска</li>
                    <li>Напишите, например: "как связать крючком" или "новости сегодня"</li>
                    <li>Нажмите Enter и выберите любое видео</li>
                </ol>
                <div class="tip-box">💡 Совет: Чтобы видео не прерывалось рекламой, можно установить браузер с блокировщиком рекламы.</div>
                <div class="exercise-box">✋ Упражнение: Найдите на YouTube видео "как отправить фото по WhatsApp" и посмотрите его.</div>
            </div>
        `
    },
    8: {
        title: "🛍️ Урок 8: Покупки в интернете (Ozon, Wildberries)",
        content: `
            <div class="lesson-body">
                <h3>Как заказывать товары с доставкой на дом</h3>
                <p>Ozon и Wildberries — самые популярные магазины в России. Там можно купить всё: от продуктов до одежды и техники.</p>
                <h3>Простая инструкция:</h3>
                <ol>
                    <li>Зайдите на ozon.ru или wildberries.ru</li>
                    <li>В поиске напишите, что ищете (например, "телефон для бабушки")</li>
                    <li>Нажмите на понравившийся товар</li>
                    <li>Нажмите "Купить" или "В корзину"</li>
                    <li>Укажите адрес и выберите способ оплаты</li>
                </ol>
                <div class="warning-box">⚠️ ВАЖНО: При оплате картой проверяйте, что сайт настоящий (адрес начинается на https://). Лучше выбирать оплату при получении.</div>
                <div class="tip-box">💡 Пенсионерам часто дают скидки по промокоду "ПЕНСИЯ" или "55+" - ищите такие акции!</div>
            </div>
        `
    }
};

function registerAdvancedModule() {
    console.log('✅ Модуль "Advanced Lessons" загружен!');
    
    // Добавляем стили модуля
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'modules/advanced-lessons/module.css';
    document.head.appendChild(link);
    
    // Расширяем уроки
    if (typeof window.lessonsData !== 'undefined') {
        window.extendedLessons = { ...window.lessonsData, ...advancedLessons };
        
        // Переопределяем showLesson
        const originalShowLesson = window.showLesson;
        window.showLesson = function(lessonNum) {
            const lesson = window.extendedLessons[lessonNum];
            if (lesson) {
                const modal = document.getElementById('lesson-modal');
                const modalTitle = document.getElementById('modal-title');
                const modalBody = document.getElementById('modal-body');
                if (modal && modalTitle && modalBody) {
                    modalTitle.textContent = lesson.title;
                    modalBody.innerHTML = lesson.content;
                    modal.style.display = 'block';
                }
            } else {
                originalShowLesson(lessonNum);
            }
        };
        
        addNewLessonCards();
        alert('🎉 Модуль с дополнительными уроками успешно загружен! Появились новые уроки 7-8.');
    }
}

function addNewLessonCards() {
    const lessonsGrid = document.querySelector('.lessons-grid');
    if (!lessonsGrid) return;
    
    // Проверяем, не добавлены ли уже
    if (document.querySelector('.module-lesson-card')) return;
    
    const newLessons = [
        { num: 7, icon: "🎥", title: "Урок 7. YouTube и видео", desc: "Как смотреть видео, найти рецепты и новости" },
        { num: 8, icon: "🛍️", title: "Урок 8. Покупки в интернете", desc: "Ozon, Wildberries, доставка на дом" }
    ];
    
    newLessons.forEach(lesson => {
        const card = document.createElement('div');
        card.className = 'lesson-card module-lesson-card';
        card.innerHTML = `
            <div class="lesson-icon">${lesson.icon}</div>
            <h3>${lesson.title}</h3>
            <p>${lesson.desc}</p>
            <span class="lesson-duration">⏱️ 25 минут</span>
            <button class="btn-lesson" onclick="showLesson(${lesson.num})">Начать урок →</button>
        `;
        lessonsGrid.appendChild(card);
    });
}

// Автоматическая регистрация при загрузке модуля
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', registerAdvancedModule);
} else {
    registerAdvancedModule();
}