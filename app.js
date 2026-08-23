const jobs = [
  {company:'오늘의집', initial:'O', logo:'logo-mint', type:'인턴', title:'콘텐츠 마케팅 인턴', meta:['서울 강남구','채용시 마감'], tags:['콘텐츠','마케팅','주 5일'], deadline:'D-5', saved:false, date:5},
  {company:'토스', initial:'T', logo:'logo-navy', type:'인턴', title:'Product Designer Intern', meta:['서울 강남구','2024.12.31까지'], tags:['디자인','Product','포트폴리오'], deadline:'D-8', saved:true, date:8},
  {company:'당근', initial:'D', logo:'logo-orange', type:'신입', title:'서비스 운영 매니저 (신입)', meta:['서울 서초구','2024.12.25까지'], tags:['운영','고객경험','신입'], deadline:'D-2', saved:false, date:2},
  {company:'카카오엔터프라이즈', initial:'K', logo:'logo-coral', type:'아르바이트', title:'데이터 라벨링 아르바이트', meta:['재택 가능','상시 모집'], tags:['데이터','재택','유연근무'], deadline:'상시', saved:true, date:10}
];
const list = document.querySelector('#jobList');
const search = document.querySelector('#searchInput');
const savedCount = document.querySelector('#savedCount');
let activeFilter = 'all';
let savedTotal = jobs.filter(job => job.saved).length + 1;

function renderJobs() {
  const query = search.value.trim().toLowerCase();
  const visible = jobs.filter(job => {
    const matchesType = activeFilter === 'all' || job.type === activeFilter;
    const haystack = [job.company, job.title, job.type, ...job.tags].join(' ').toLowerCase();
    return matchesType && haystack.includes(query);
  });
  if (!visible.length) {
    list.innerHTML = '<div class="empty-state">찾으시는 공고가 없어요.<br />검색어를 바꾸거나 다른 필터를 선택해 보세요.</div>';
    return;
  }
  list.innerHTML = visible.map(job => `<article class="job-card"><div><div class="job-company"><span class="company-logo ${job.logo}">${job.initial}</span><div><strong>${job.company}</strong><small>${job.type} · 추천 공고</small></div></div><h3 class="job-title">${job.title}</h3><div class="job-meta">${job.meta.map(item => `<span>${item}</span>`).join('')}</div><div class="job-tags">${job.tags.map((tag, index) => `<span class="job-tag ${index === 0 ? 'accent' : ''}">${tag}</span>`).join('')}</div></div><div class="job-side"><button class="heart ${job.saved ? 'saved' : ''}" data-company="${job.company}" aria-label="${job.saved ? '저장 취소' : '공고 저장'}">${job.saved ? '♥' : '♡'}</button><span class="deadline">${job.deadline}</span></div></article>`).join('');
  document.querySelectorAll('.heart').forEach(button => button.addEventListener('click', () => {
    const job = jobs.find(item => item.company === button.dataset.company);
    job.saved = !job.saved;
    savedTotal += job.saved ? 1 : -1;
    savedCount.textContent = savedTotal;
    renderJobs();
  }));
}
document.querySelectorAll('.filter-chip').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter-chip').forEach(chip => chip.classList.remove('active'));
  button.classList.add('active'); activeFilter = button.dataset.filter; renderJobs();
}));
search.addEventListener('input', renderJobs);
document.querySelector('#resetButton').addEventListener('click', () => { search.value = ''; activeFilter = 'all'; document.querySelectorAll('.filter-chip').forEach((chip, index) => chip.classList.toggle('active', index === 0)); renderJobs(); });
document.querySelector('#sortButton').addEventListener('click', () => { jobs.sort((a,b) => a.date - b.date); renderJobs(); });
renderJobs();
