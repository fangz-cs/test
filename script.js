
document.addEventListener('DOMContentLoaded', () => {
    // 从 HTML 中获取嵌入的 JSON 数据并解析
    const problemsData = JSON.parse(document.getElementById('problem-data').textContent);
    let currentIndex = 0;

    // 获取 DOM 元素
    const titleEl = document.getElementById('question-title');
    const tableEl = document.getElementById('metadata-table');
    const contentEl = document.getElementById('question-content');
    const counterEl = document.getElementById('problem-counter');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    function formatContent(content) {
        // 将基本换行符转换为 <br>
        content = content.replace(/\r\n|\n|\r/g, '<br>');
        // 为关键部分添加标题样式
        content = content.replace(/^(Input|Output|Constraints)(<br>|$)/gm, '<strong>$1</strong>');
        // 将 "Sample Input/Output X" 加粗
        content = content.replace(/^(Sample (?:Input|Output) \d+)(<br>|$)/gm, '<strong>$1</strong>');
        // 查找代码块并用 <pre> 标签包裹
        content = content.replace(/<strong>Sample (?:Input|Output) \d+<\/strong><br>([\s\S]*?)(?=<br><strong>Sample|(?=($))|$)/g, (match, code) => {
            const header = match.match(/<strong>.*?<\/strong>/)[0];
            // 移除不必要的 <br> 并清理代码
            const cleanedCode = code.replace(/<br>/g, '\n').trim();
            return `${header}<pre>${cleanedCode}</pre>`;
        });
        return content;
    }

    function renderProblem(index) {
        if (index < 0 || index >= problemsData.length) {
            return;
        }

        const problem = problemsData[index];

        // 更新标题和计数器
        titleEl.textContent = problem.question_title || '无标题';
        counterEl.textContent = `问题 ${index + 1} / ${problemsData.length}`;

        // 更新元数据表格
        tableEl.innerHTML = `
            <tbody>
                <tr><td>平台 (Platform)</td><td>${problem.platform || 'N/A'}</td></tr>
                <tr><td>问题 ID (Question ID)</td><td>${problem.question_id || 'N/A'}</td></tr>
                <tr><td>比赛 ID (Contest ID)</td><td>${problem.contest_id || 'N/A'}</td></tr>
                <tr><td>难度 (Difficulty)</td><td>${problem.difficulty || 'N/A'}</td></tr>
            </tbody>
        `;
        
        // 更新问题内容
        contentEl.innerHTML = formatContent(problem.question_content || '无内容。');

        // 更新按钮状态
        prevBtn.disabled = index === 0;
        nextBtn.disabled = index === problemsData.length - 1;
    }

    // 事件监听
    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            renderProblem(currentIndex);
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentIndex < problemsData.length - 1) {
            currentIndex++;
            renderProblem(currentIndex);
        }
    });

    // 初始加载第一个问题
    renderProblem(currentIndex);
});
