// 模拟数据 - 实际使用时需要从后端API获取
const mockData = {
    updateTime: '2026-01-28 10:30:00',
    events: [
        {
            id: 1,
            title: 'OpenAI发布GPT-5，多模态能力大幅提升',
            category: 'model',
            categoryName: '模型迭代',
            description: '据多家科技媒体报道，OpenAI正式发布GPT-5模型，在视觉理解、代码生成和推理能力上实现重大突破。新模型支持更长的上下文窗口，达到200万tokens。',
            heat: 95,
            sources: [
                { name: '36氪 - OpenAI发布GPT-5详细报道', url: 'https://36kr.com/p/2614258935041' },
                { name: '机器之心 - GPT-5技术解析', url: 'https://www.jiqizhixin.com/articles/2024-01-28-gpt5' }
            ]
        },
        {
            id: 2,
            title: '字节跳动推出豆包AI助手企业版',
            category: 'product',
            categoryName: '新产品',
            description: '字节跳动旗下豆包AI正式推出企业版服务，提供定制化AI助手解决方案，支持企业知识库接入、多轮对话和任务自动化功能。',
            heat: 88,
            sources: [
                { name: '36氪 - 字节豆包企业版上线', url: 'https://36kr.com/p/2614258935042' },
                { name: '虎嗅 - 豆包AI商业化提速', url: 'https://www.huxiu.com/article/2024012801.html' }
            ]
        },
        {
            id: 3,
            title: '清华团队发布开源大模型ChatGLM4',
            category: 'model',
            categoryName: '模型迭代',
            description: '清华大学KEG实验室发布ChatGLM4开源模型，性能接近GPT-4水平，支持中英双语，参数规模达到130B，可在消费级GPU上部署。',
            heat: 82,
            sources: [
                { name: '机器之心 - ChatGLM4开源发布', url: 'https://www.jiqizhixin.com/articles/2024-01-28-chatglm4' },
                { name: '量子位 - 清华130B大模型解读', url: 'https://www.qbitai.com/2024/01/28/chatglm4.html' }
            ]
        },
        {
            id: 4,
            title: 'AI芯片突破：华为昇腾910C性能提升3倍',
            category: 'tech',
            categoryName: '技术创新',
            description: '华为发布新一代AI训练芯片昇腾910C，采用5nm工艺，算力达到640 TFLOPS，能效比提升50%，支持大规模分布式训练。',
            heat: 76,
            sources: [
                { name: '36氪 - 华为昇腾910C发布会', url: 'https://36kr.com/p/2614258935043' },
                { name: '虎嗅 - 国产AI芯片新突破', url: 'https://www.huxiu.com/article/2024012802.html' }
            ]
        },
        {
            id: 5,
            title: '百度文心一言用户量突破2亿',
            category: 'business',
            categoryName: '商业动态',
            description: '百度宣布文心一言注册用户数突破2亿，日活跃用户超过5000万，企业客户超过10万家，成为国内用户规模最大的AI助手产品。',
            heat: 71,
            sources: [
                { name: '36氪 - 文心一言用户破2亿', url: 'https://36kr.com/p/2614258935044' },
                { name: '虎嗅 - 百度AI商业化成果', url: 'https://www.huxiu.com/article/2024012803.html' }
            ]
        },
        {
            id: 6,
            title: 'Sora竞品来了：阿里发布视频生成模型EMO',
            category: 'product',
            categoryName: '新产品',
            description: '阿里达摩院发布视频生成模型EMO，可根据文本和图片生成高质量视频，支持多种风格转换，生成速度比Sora快2倍。',
            heat: 85,
            sources: [
                { name: '机器之心 - 阿里EMO视频生成模型', url: 'https://www.jiqizhixin.com/articles/2024-01-28-emo' },
                { name: '量子位 - Sora竞品EMO技术解析', url: 'https://www.qbitai.com/2024/01/28/ali-emo.html' }
            ]
        }
    ]
};

// 全局变量
let currentCategory = 'all';
let allEvents = [];

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

// 初始化应用
function initializeApp() {
    loadData();
    setupEventListeners();
}

// 加载数据
function loadData() {
    // 模拟加载延迟
    setTimeout(() => {
        allEvents = mockData.events;
        document.getElementById('updateTime').textContent = mockData.updateTime;
        document.getElementById('loading').classList.add('hidden');
        renderEvents(allEvents);
    }, 800);
}

// 手动刷新数据
function refreshData() {
    const refreshBtn = document.getElementById('refreshBtn');
    const updateTimeEl = document.getElementById('updateTime');

    // 禁用按钮，添加加载动画
    refreshBtn.disabled = true;
    refreshBtn.classList.add('loading');
    refreshBtn.textContent = '🔄 更新中...';

    // 模拟抓取新数据
    setTimeout(() => {
        // 更新时间戳
        const now = new Date();
        const timeString = now.toLocaleString('zh-CN', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        });

        updateTimeEl.textContent = timeString;

        // 重新加载数据
        allEvents = mockData.events;
        filterEvents();

        // 恢复按钮状态
        refreshBtn.disabled = false;
        refreshBtn.classList.remove('loading');
        refreshBtn.textContent = '🔄 手动更新';

        // 显示成功提示
        showNotification('✓ 数据已更新');
    }, 1500);
}

// 设置事件监听
function setupEventListeners() {
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentCategory = tab.dataset.category;
            filterEvents();
        });
    });

    // 手动更新按钮
    const refreshBtn = document.getElementById('refreshBtn');
    refreshBtn.addEventListener('click', () => {
        refreshData();
    });
}

// 过滤事件
function filterEvents() {
    const filtered = currentCategory === 'all'
        ? allEvents
        : allEvents.filter(event => event.category === currentCategory);
    renderEvents(filtered);
}

// 渲染事件列表
function renderEvents(events) {
    const container = document.getElementById('eventsContainer');

    if (events.length === 0) {
        container.innerHTML = '<div class="event-card"><p style="text-align:center;color:#999;">暂无相关事件</p></div>';
        return;
    }

    // 按热度排序
    const sortedEvents = [...events].sort((a, b) => b.heat - a.heat);

    container.innerHTML = sortedEvents.map(event => createEventCard(event)).join('');
}

// 创建事件卡片
function createEventCard(event) {
    const sourcesHtml = event.sources.map(source =>
        `<a href="${source.url}" class="source-link" target="_blank">${source.name}</a>`
    ).join('');

    return `
        <div class="event-card">
            <div class="event-header">
                <h2 class="event-title">${event.title}</h2>
                <span class="heat-badge">🔥 热度 ${event.heat}</span>
            </div>
            <span class="event-category">${event.categoryName}</span>
            <p class="event-description">${event.description}</p>
            <div class="sources">
                <div class="sources-title">📰 来源媒体</div>
                <div class="source-links">${sourcesHtml}</div>
            </div>
        </div>
    `;
}

// 显示通知
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add('show');
    }, 100);

    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
}
