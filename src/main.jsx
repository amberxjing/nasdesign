import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import ArrowDownToLine from 'lucide-react/dist/esm/icons/arrow-down-to-line.js';
import ArrowLeft from 'lucide-react/dist/esm/icons/arrow-left.js';
import Battery from 'lucide-react/dist/esm/icons/battery.js';
import Bell from 'lucide-react/dist/esm/icons/bell.js';
import ChevronDown from 'lucide-react/dist/esm/icons/chevron-down.js';
import ChevronRight from 'lucide-react/dist/esm/icons/chevron-right.js';
import Copy from 'lucide-react/dist/esm/icons/copy.js';
import Eye from 'lucide-react/dist/esm/icons/eye.js';
import EyeOff from 'lucide-react/dist/esm/icons/eye-off.js';
import FileSpreadsheet from 'lucide-react/dist/esm/icons/file-spreadsheet.js';
import FileText from 'lucide-react/dist/esm/icons/file-text.js';
import Grid2X2 from 'lucide-react/dist/esm/icons/grid-2x2.js';
import Lock from 'lucide-react/dist/esm/icons/lock.js';
import Moon from 'lucide-react/dist/esm/icons/moon.js';
import Plus from 'lucide-react/dist/esm/icons/plus.js';
import Search from 'lucide-react/dist/esm/icons/search.js';
import Share2 from 'lucide-react/dist/esm/icons/share-2.js';
import Signal from 'lucide-react/dist/esm/icons/signal.js';
import Upload from 'lucide-react/dist/esm/icons/upload.js';
import Users from 'lucide-react/dist/esm/icons/users.js';
import Video from 'lucide-react/dist/esm/icons/video.js';
import Wifi from 'lucide-react/dist/esm/icons/wifi.js';
import X from 'lucide-react/dist/esm/icons/x.js';
import './styles.css';
import nasDeviceImage from '../asset/nas实体图.png';
import parisPosterImage from '../asset/optimized/movie-posters/paris-poster.webp';
import posterJuno from '../asset/posters/juno.webp';
import posterHer from '../asset/posters/her.webp';
import posterGraduate from '../asset/posters/the-graduate.webp';
import posterParisSummer from '../asset/posters/paris-summer.webp';
import posterAboutTime from '../asset/posters/about-time.webp';
import posterSeenUnseen from '../asset/posters/the-seen-and-unseen.webp';
import posterCallMe from '../asset/posters/call-me-by-your-name.webp';
import posterPerfectDays from '../asset/posters/perfect-days.webp';
import posterAftersun from '../asset/posters/aftersun.webp';
import posterGrandBudapest from '../asset/posters/grand-budapest-hotel.webp';
import posterLaLaLand from '../asset/posters/la-la-land.webp';
import posterLeon from '../asset/posters/leon-the-professional.webp';
import folderIcon from '../asset/icons/custom/folder.svg';
import pdfFileIcon from '../asset/icons/custom/pdf-file.svg';
import backupActionIcon from '../asset/icons/替换/首页备份icon.svg';
import downloadActionIcon from '../asset/icons/替换/首页 下载icon.svg';
import transferStatusIcon from '../asset/icons/替换/首页右上角 传输.svg';
import filterReplaceIcon from '../asset/icons/替换/影视和文件的筛选.svg';
import deviceBackIcon from '../asset/icons/替换/设备返回.svg';
import storageUsageImage from '../asset/icons/替换/35.svg';

function BackupIcon({ size = 24, strokeWidth = 2, className = '', ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`lucide lucide-backup ${className}`.trim()}
      aria-hidden="true"
      {...props}
    >
      <path d="M12 3v10" />
      <path d="m7 8 5 5 5-5" />
      <rect x="4" y="16" width="16" height="5" rx="2" />
    </svg>
  );
}

const fileRows = [
  { id: 'photo', type: 'folder', title: '摄影胶片', meta: '2025-09-12 14:30   235个项目', locked: true },
  { id: 'family', type: 'folder', title: '家庭', meta: '2025-09-12 14:30   10个项目', shared: true },
  { id: 'work', type: 'folder', title: '工作', meta: '2025-09-12 14:30   134个项目', shared: true },
  { id: 'notes', type: 'folder', title: '我的读书笔记', meta: '2025-09-12 14:30   5个项目' },
  { id: 'portfolio', type: 'pdf', title: '设计师作品集.pdf', meta: '2025-09-12 14:30   23.2MB' },
  { id: 'journal', type: 'folder', title: '手帐', meta: '2025-09-12 14:30   7个项目', locked: true },
];

const recycleRows = [
  { id: 'discarded-draft', type: 'pdf', title: '废弃稿_首页改版.pdf', meta: '已删除 2天前   18.6MB' },
  { id: 'old-proposal', type: 'pdf', title: '旧版提案备份.pdf', meta: '已删除 5天前   9.4MB' },
  { id: 'temp-assets', type: 'folder', title: '临时素材包', meta: '已删除 7天前   42个项目' },
];

const recentRows = [
  { id: 'portfolio', icon: FileText, title: '设计师作品集', meta: 'PDF · 23.2MB · 刚刚' },
  { id: 'travel', icon: Video, title: '家庭旅行记录', meta: 'MP4 · 266MB · 上午9:40' },
  { id: 'review', icon: FileSpreadsheet, title: 'Q3 绩效考核.', meta: 'XLSX · 4MB · 昨天 19:30' },
];

const recentMovies = [
  { id: 'juno', title: '朱诺', meta: '已看70%', progress: 70, image: posterJuno },
  { id: 'her', title: '她', meta: '已看20%', progress: 20, image: posterHer },
  { id: 'graduate', title: '毕业生', meta: '已看70%', progress: 70, image: posterGraduate },
  { id: 'paris-summer', title: '巴黎夏日', meta: '已看70%', progress: 70, image: posterParisSummer },
  { id: 'la-la-land', title: '爱乐之城', meta: '已看45%', progress: 45, image: posterLaLaLand },
  { id: 'perfect-days', title: '完美的日子', meta: '已看30%', progress: 30, image: posterPerfectDays },
  { id: 'aftersun', title: '晒后假日', meta: '已看85%', progress: 85, image: posterAftersun },
];

const libraryMovies = [
  { id: 'about-time', title: '时间恋旅人', quality: true, image: posterAboutTime },
  { id: 'seen-unseen', title: '亦真亦幻', image: posterSeenUnseen },
  { id: 'call-me', title: '以你的名字呼唤', image: posterCallMe },
  { id: 'perfect-days', title: '完美的日子', quality: true, image: posterPerfectDays },
  { id: 'aftersun', title: '晒后假日', image: posterAftersun },
  { id: 'grand-budapest', title: '布达佩斯大饭店', image: posterGrandBudapest },
  { id: 'la-la-land', title: '爱乐之城', quality: true, image: posterLaLaLand },
  { id: 'leon', title: '这个杀手不太冷', image: posterLeon },
  { id: 'paris-summer-lib', title: '巴黎夏日', image: posterParisSummer },
];

const taskSeeds = [
  { id: 'photo', label: '相册备份', total: 1600, initial: 22.56 },
  { id: 'sync', label: '云盘同步', total: 633, initial: 9.64 },
  { id: 'download', label: '文件下载', initial: 12.6, percentOnly: true },
];

function App() {
  const [activePage, setActivePage] = useState('home');
  const [fileInitialTab, setFileInitialTab] = useState('全部');
  const [searchOrigin, setSearchOrigin] = useState('home');
  const [overlay, setOverlay] = useState(null);
  const navigate = (page, options = {}) => {
    if (page === 'files' && options.fileTab) setFileInitialTab(options.fileTab);
    if (page === 'search') setSearchOrigin(options.from || activePage);
    setActivePage(page);
  };

  return (
    <div className="stage">
      <div className={`phone phone-${activePage} ${activePage === 'profile' ? 'phone-device' : ''}`}>
        <StatusBar />
        <main className="page-shell">
          {activePage === 'home' && <HomePage onNavigate={navigate} onOpen={setOverlay} />}
          {activePage === 'files' && <FilesPage initialTab={fileInitialTab} onNavigate={navigate} />}
          {activePage === 'video' && <VideoPage onNavigate={navigate} />}
          {activePage === 'profile' && <DevicePage onNavigate={navigate} />}
          {activePage === 'search' && <SearchPage origin={searchOrigin} onNavigate={navigate} />}
        </main>
        {activePage !== 'profile' && activePage !== 'search' && <BottomNav activePage={activePage} onNavigate={navigate} onOpen={setOverlay} />}
        {overlay && <Overlay kind={overlay} onClose={() => setOverlay(null)} />}
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="status-bar">
      <span>9:41</span>
      <div className="status-icons" aria-hidden="true">
        <Signal size={18} strokeWidth={3.2} />
        <Wifi size={18} strokeWidth={3.1} />
        <Battery size={24} strokeWidth={2.6} />
      </div>
    </div>
  );
}

function IconButton({ children, label, className = '', onClick }) {
  return (
    <button type="button" className={`icon-button ${className}`} aria-label={label} onClick={onClick}>
      {children}
    </button>
  );
}

function HomePage({ onNavigate }) {
  const [recentVisible, setRecentVisible] = useState(true);
  const [taskProgress, setTaskProgress] = useState(() => taskSeeds.map((task) => task.initial));
  const RecentVisibilityIcon = recentVisible ? Eye : EyeOff;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTaskProgress((current) => current.map((value, index) => {
        if (value >= 100) return 100;
        const step = index === 1 ? 1.6 : index === 2 ? 1.2 : 2.4;
        return Math.min(100, Number((value + step).toFixed(1)));
      }));
    }, 850);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="page home-page">
      <div className="home-header">
        <button type="button" className="home-greeting">
          <Moon size={31} fill="currentColor" strokeWidth={0} />
          <span>晚上好</span>
        </button>
        <div className="home-header-actions">
          <IconButton label="搜索" onClick={() => onNavigate('search', { from: 'home' })}>
            <Search size={34} strokeWidth={2.5} />
          </IconButton>
          <IconButton label="通知">
            <Bell size={32} strokeWidth={2.3} />
          </IconButton>
          <IconButton label="传输状态" className="transfer-button">
            <img className="transfer-icon" src={transferStatusIcon} alt="" />
          </IconButton>
        </div>
      </div>

      <button type="button" className="home-device" onClick={() => onNavigate('profile')}>
        <span className="nas-orb">
          <img src={nasDeviceImage} alt="My NAS 001" />
        </span>
        <div>
          <h1>My NAS 001 <ChevronRight size={23} strokeWidth={1.9} /></h1>
          <p><Wifi size={20} strokeWidth={2.8} />正常</p>
        </div>
      </button>

      <div className="home-card-grid">
        <section className="storage-card" aria-label="存储空间">
          <h2>已用空间</h2>
          <div className="storage-number">
            <img className="storage-number-img" src={storageUsageImage} alt="35" />
            <span>%</span>
          </div>
          <p>4.2TB / 12TB</p>
          <StorageSegments active={3} total={9} />
        </section>

        <section className="task-card" aria-label="后台任务">
          <div className="task-card-head">
            <h2>后台任务</h2>
            <span>3</span>
          </div>
          <ul>
            {taskSeeds.map((task, index) => (
              <TaskProgress key={task.id} task={task} value={taskProgress[index]} />
            ))}
          </ul>
        </section>
      </div>

      <div className="quick-actions">
        <QuickAction icon={Upload} label="上传" />
        <QuickAction iconSrc={downloadActionIcon} label="下载" />
        <QuickAction iconSrc={backupActionIcon} label="备份" />
        <QuickAction icon={Share2} label="共享" />
      </div>

      <div className="home-carousel-dots" aria-hidden="true">
        <span />
        <span />
      </div>

      <section className="recent-section">
        <div className="section-title">
          <h2>
            最近访问
            <button
              type="button"
              className="recent-eye-button"
              aria-label={recentVisible ? '隐藏最近访问' : '显示最近访问'}
              aria-pressed={!recentVisible}
              onClick={() => setRecentVisible((value) => !value)}
            >
              <RecentVisibilityIcon size={21} strokeWidth={2.5} />
            </button>
          </h2>
          <button type="button" aria-label="查看最近访问" onClick={() => onNavigate('files', { fileTab: '最近' })}><ChevronRight size={25} /></button>
        </div>
        {recentVisible && recentRows.map((row) => (
          <RecentRow key={row.id} icon={row.icon} title={row.title} meta={row.meta} />
        ))}
      </section>

    </section>
  );
}

function StorageSegments({ active, total }) {
  return (
    <div className="storage-segments" aria-hidden="true">
      {Array.from({ length: total }, (_, index) => (
        <i className={index < active ? 'active' : ''} key={index} />
      ))}
    </div>
  );
}

function TaskProgress({ task, value }) {
  const detail = task.percentOnly
    ? `${value >= 100 ? 100 : value.toFixed(1)}%`
    : `${Math.round((task.total * value) / 100)}/${task.total}`;

  return (
    <li>
      <span className="task-progress-head">
        <span className="task-label">{task.label}</span>
        <em>{detail}</em>
      </span>
      <b style={{ '--progress': `${value}%` }}><i /></b>
    </li>
  );
}

function DotMatrix({ rows, cols, pattern = 'metric' }) {
  const dots = [];
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      let active = col < 7;
      if (pattern === 'storage') active = row > 0 || col < 2;
      dots.push(<i className={active ? 'active' : ''} key={`${row}-${col}`} />);
    }
  }
  return <div className={`dot-matrix ${pattern}`}>{dots}</div>;
}

function QuickAction({ icon: Icon, iconSrc, label, onClick }) {
  return (
    <button type="button" className="quick-action" onClick={onClick}>
      {iconSrc ? <img src={iconSrc} alt="" /> : <Icon size={36} strokeWidth={1.7} />}
      <span>{label}</span>
    </button>
  );
}

function RecentRow({ icon: Icon, title, meta }) {
  return (
    <button type="button" className="recent-row">
      <span className="recent-thumb"><Icon size={27} strokeWidth={1.9} /></span>
      <span>
        <strong>{title}</strong>
        <small>{meta}</small>
      </span>
    </button>
  );
}

function BottomNav({ activePage, onNavigate, onOpen }) {
  const items = [
    { id: 'home', label: '首页' },
    { id: 'files', label: '文件' },
    { id: 'add', icon: Plus, label: '新增' },
    { id: 'video', label: '影视' },
    { id: 'profile', label: '个人' },
  ];

  return (
    <nav className="bottom-nav" aria-label="主导航">
      {items.map(({ id, icon: Icon, label }) => (
        <button
          type="button"
          className={`bottom-nav-item ${activePage === id ? 'active' : ''} ${id === 'add' ? 'nav-add' : ''}`}
          aria-label={label}
          key={id}
          onClick={() => {
            if (id === 'add') {
              onOpen('create');
              return;
            }
            onNavigate(id);
          }}
        >
          {id === 'add' ? (
            <Icon size={28} strokeWidth={2} />
          ) : (
            <TabGlyph type={id} active={activePage === id} />
          )}
        </button>
      ))}
    </nav>
  );
}

function TabGlyph({ type, active }) {
  const stroke = 'currentColor';
  if (type === 'home') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M6.5 15.2c0-1.3.6-2.4 1.6-3.2l5.4-4.3c1.5-1.2 3.5-1.2 5 0l5.4 4.3c1 .8 1.6 1.9 1.6 3.2v8.3c0 2.2-1.8 4-4 4h-11c-2.2 0-4-1.8-4-4v-8.3Z" fill={active ? 'currentColor' : 'none'} stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M16 21.2v3" stroke={active ? '#191919' : stroke} strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'files') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M9 5.5h9.2L25 12.3V23c0 2.2-1.8 4-4 4H9c-2.2 0-4-1.8-4-4V9.5c0-2.2 1.8-4 4-4Z" fill={active ? 'currentColor' : 'none'} stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M18 6v6.5h6.5" fill="none" stroke={active ? '#191919' : stroke} strokeWidth="2.4" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === 'video') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <rect x="6" y="6" width="20" height="20" rx="5" fill="none" stroke={stroke} strokeWidth="2.4" />
        <path d="M14 12.5v7l6-3.5-6-3.5Z" fill={active ? 'currentColor' : 'none'} stroke={stroke} strokeWidth="2.4" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="11" fill="none" stroke={stroke} strokeWidth="2.4" />
      <path d="M10.5 19.5c1.3 2 3.1 3 5.5 3s4.2-1 5.5-3" fill="none" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

function FilesPage({ initialTab = '全部', onNavigate }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [selected, setSelected] = useState([]);
  const [gridMode, setGridMode] = useState(false);

  const visibleRows = useMemo(() => {
    if (activeTab === '保险箱') return fileRows.filter((row) => row.locked);
    if (activeTab === '共享') return fileRows.filter((row) => row.shared);
    if (activeTab === '最近') return fileRows.slice(0, 2);
    if (activeTab === '回收站') return recycleRows;
    return fileRows;
  }, [activeTab]);

  const toggleSelected = (id) => {
    setSelected((current) => (
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    ));
  };

  return (
    <section className="page files-page">
      <div className="files-header">
        <h1>文件</h1>
        <button type="button" className="search-pill" onClick={() => onNavigate('search', { from: 'files' })}>
          <Search size={21} strokeWidth={2.5} />
          <span>搜索文件..</span>
        </button>
      </div>

      <div className="file-tabs" aria-label="文件分类">
        {['全部', '最近', '共享', '保险箱', '回收站'].map((tab) => (
          <button
            type="button"
            className={activeTab === tab ? 'active' : ''}
            onClick={() => setActiveTab(tab)}
            key={tab}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="file-toolbar">
        <button type="button" className="sort-button">按创建时间 <ChevronDown size={15} /></button>
        <div>
          <IconButton label="筛选">
            <img className="toolbar-icon-img" src={filterReplaceIcon} alt="" />
          </IconButton>
          <IconButton label={gridMode ? '列表视图' : '网格视图'} onClick={() => setGridMode((value) => !value)}>
            <Grid2X2 size={21} strokeWidth={2.1} />
          </IconButton>
        </div>
      </div>

      <div className={gridMode ? 'file-grid-list' : 'file-list'}>
        {visibleRows.map((row) => (
          <FileRow
            key={row.id}
            row={row}
            selected={selected.includes(row.id)}
            onSelect={() => toggleSelected(row.id)}
          />
        ))}
      </div>
    </section>
  );
}

function FileRow({ row, selected, onSelect }) {
  return (
    <button type="button" className="file-row" onClick={onSelect}>
      <img className={row.type === 'folder' ? 'folder-thumb' : 'pdf-thumb'} src={row.type === 'folder' ? folderIcon : pdfFileIcon} alt="" />
      <span className="file-copy">
        <strong>{row.title}</strong>
        <small>{row.meta}</small>
      </span>
      <span className="file-badge-slot">
        {row.locked && <Lock size={18} strokeWidth={1.9} />}
        {row.shared && <span className="shared-badge"><Users size={14} strokeWidth={2.3} /></span>}
      </span>
      <span className={`select-ring ${selected ? 'selected' : ''}`} />
    </button>
  );
}

function VideoPage({ onNavigate }) {
  const [sourceFilter, setSourceFilter] = useState('来自NAS');
  const [typeFilter, setTypeFilter] = useState('全部类型');
  const [openFilter, setOpenFilter] = useState(null);
  const [recentVisible, setRecentVisible] = useState(true);
  const RecentVisibilityIcon = recentVisible ? Eye : EyeOff;
  const sourceOptions = ['来自NAS', '百度网盘', '迅雷云盘', '115网盘'];
  const typeOptions = ['全部类型', '电影', '电视剧', '综艺'];

  return (
    <section className="page video-page">
      <div className="video-header">
        <h1>影视</h1>
        <IconButton label="搜索影视" onClick={() => onNavigate('search', { from: 'video' })}>
          <Search size={27} strokeWidth={2.1} />
        </IconButton>
      </div>

      <section className="continue-section">
        <div className="video-section-head">
          <h2>
            最近播放
            <button
              type="button"
              className="recent-eye-button"
              aria-label={recentVisible ? '隐藏最近播放' : '显示最近播放'}
              aria-pressed={!recentVisible}
              onClick={() => setRecentVisible((value) => !value)}
            >
              <RecentVisibilityIcon size={19} strokeWidth={2.4} />
            </button>
          </h2>
          <button type="button" aria-label="查看全部最近播放"><ChevronRight size={20} /></button>
        </div>
        {recentVisible && <div className="continue-scroller">
          {recentMovies.map((movie) => (
            <MoviePoster key={movie.id} title={movie.title} meta={movie.meta} image={movie.image} progress={movie.progress} compact />
          ))}
        </div>}
      </section>

      <section className="library-section">
        <h2>影视库</h2>
        <div className="library-toolbar">
          <div>
            <span className="filter-anchor">
              <button type="button" className={openFilter === 'source' ? 'open' : ''} onClick={() => setOpenFilter(openFilter === 'source' ? null : 'source')}>
                {sourceFilter} <ChevronDown size={14} fill="currentColor" />
              </button>
              {openFilter === 'source' && (
                <FilterPopover label="来源" options={sourceOptions} value={sourceFilter} onSelect={(value) => { setSourceFilter(value); setOpenFilter(null); }} />
              )}
            </span>
            <span className="filter-anchor">
              <button type="button" className={openFilter === 'type' ? 'open' : ''} onClick={() => setOpenFilter(openFilter === 'type' ? null : 'type')}>
                {typeFilter} <ChevronDown size={14} fill="currentColor" />
              </button>
              {openFilter === 'type' && (
                <FilterPopover label="分类" options={typeOptions} value={typeFilter} onSelect={(value) => { setTypeFilter(value); setOpenFilter(null); }} />
              )}
            </span>
          </div>
          <IconButton label="影视筛选">
            <img className="toolbar-icon-img" src={filterReplaceIcon} alt="" />
          </IconButton>
        </div>
        <div className="movie-grid">
          {libraryMovies.map((movie) => (
            <MoviePoster key={movie.id} title={movie.title} quality={movie.quality} image={movie.image} />
          ))}
        </div>
      </section>
    </section>
  );
}

function FilterPopover({ label, options, value, onSelect }) {
  return (
    <div className="filter-popover" role="listbox" aria-label={label}>
      {options.map((option) => (
        <button
          type="button"
          className={option === value ? 'selected' : ''}
          role="option"
          aria-selected={option === value}
          onClick={() => onSelect(option)}
          key={option}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function SearchPage({ origin, onNavigate }) {
  const [query, setQuery] = useState('');
  const suggestions = ['设计师作品集', '家庭旅行记录', 'Q3 绩效考核', '巴黎夏日', '废弃稿'];
  const keyboardRows = [
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
  ];

  const typeKey = (key) => {
    if (key === 'backspace') {
      setQuery((value) => value.slice(0, -1));
      return;
    }
    if (key === 'space') {
      setQuery((value) => `${value} `);
      return;
    }
    setQuery((value) => `${value}${key}`);
  };

  return (
    <section className={`page search-page from-${origin}`}>
      <div className="search-top">
        <button type="button" className="search-back" aria-label="返回" onClick={() => onNavigate(origin)}>
          <ArrowLeft size={24} strokeWidth={2.1} />
        </button>
        <label className="search-field">
          <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索文件、影视、设备" />
        </label>
        <button type="button" className="search-cancel" onClick={() => onNavigate(origin)}>取消</button>
      </div>

      <div className="search-body">
        <h2>{query ? '搜索中' : '最近搜索'}</h2>
        <div className="search-suggestions">
          {suggestions.map((item) => (
            <button type="button" onClick={() => setQuery(item)} key={item}>{item}</button>
          ))}
        </div>
      </div>

      <div className="fake-keyboard" aria-label="模拟键盘">
        {keyboardRows.map((row) => (
          <div className="keyboard-row" key={row.join('')}>
            {row.map((key) => (
              <button type="button" onClick={() => typeKey(key)} key={key}>{key}</button>
            ))}
          </div>
        ))}
        <div className="keyboard-row keyboard-tools">
          <button type="button" onClick={() => typeKey('backspace')}>删除</button>
          <button type="button" className="space-key" onClick={() => typeKey('space')}>空格</button>
          <button type="button">搜索</button>
        </div>
      </div>
    </section>
  );
}

function MoviePoster({ title, meta, quality = false, compact = false, image, progress }) {
  return (
    <button type="button" className={`movie-card ${compact ? 'compact' : ''}`}>
      <span className="poster-wrap">
        {quality && <span className="quality-tag">4K</span>}
        <img
          src={image || parisPosterImage}
          alt={title}
          loading={compact ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={compact ? 'high' : 'auto'}
        />
        {compact && <span className="movie-progress"><i style={{ width: `${progress || 0}%` }} /></span>}
      </span>
      <strong>{title}</strong>
      {meta && <small>{meta}</small>}
    </button>
  );
}

function DevicePage({ onNavigate }) {
  return (
    <section className="page device-page">
      <div className="device-nav">
        <IconButton label="返回首页" onClick={() => onNavigate('home')}>
          <img className="device-back-icon" src={deviceBackIcon} alt="" />
        </IconButton>
        <button type="button" className="device-title">My NAS 001 <ChevronDown size={15} fill="currentColor" /></button>
        <IconButton label="添加设备" className="device-add">
          <Plus size={24} strokeWidth={2.2} />
        </IconButton>
      </div>

      <div className="device-hero">
        <div>
          <h1>运行<span>正常</span>。</h1>
          <p>已稳定运行 5天19小时</p>
        </div>
        <img src={nasDeviceImage} alt="My NAS 001" />
      </div>

      <button type="button" className="device-info-card">
        <strong>产品信息</strong>
        <span>版本号、SN码等 <ChevronRight size={18} /></span>
      </button>

      <section className="status-panel">
        <div className="panel-head">
          <h2>性能状态 <StatusBadge /></h2>
          <button type="button">进程监控 <ChevronRight size={18} /></button>
        </div>
        <div className="metric-grid">
          <MetricCard label="CPU" value="62" caption="温度38℃" />
          <MetricCard label="内存" value="70" caption="1.6GB/2.4GB" />
        </div>
      </section>

      <section className="network-panel">
        <div className="panel-head">
          <h2>网络情况 <StatusBadge /></h2>
          <button type="button" aria-label="查看网络详情"><ChevronRight size={20} /></button>
        </div>
        <div className="speed-grid">
          <SpeedStat label="下载" value="50" unit="Mb/s" />
          <SpeedStat label="上传" value="100" unit="Mb/s" />
          <SpeedStat label="网口" value="1000" unit="Mb/s" />
        </div>
        <InfoRow label="连接方式:" value="有线网络" />
        <AddressRow label="IPv4地址:" value="10:51.21.196" />
        <AddressRow label="物理地址(MAC)" value="dc:62:94:2f:ce:3c" />
      </section>

      <button type="button" className="resolve-button">
        解绑设备
      </button>

      <button type="button" className="shutdown-button">
        关机
      </button>
    </section>
  );
}

function StatusBadge() {
  return <span className="status-badge"><i />正常</span>;
}

function MetricCard({ label, value, caption }) {
  return (
    <div className="metric-card">
      <span>{label}</span>
      <div className="metric-value"><strong>{value}</strong><small>%</small></div>
      <DotMatrix rows={1} cols={10} />
      <p>{caption}</p>
    </div>
  );
}

function SpeedStat({ label, value, unit }) {
  return (
    <div className="speed-stat">
      <span>{label}</span>
      <strong>{value}<small>{unit}</small></strong>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="info-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function AddressRow({ label, value }) {
  return (
    <div className="address-row">
      <span>{label}</span>
      <button type="button">{value} <Copy size={14} strokeWidth={1.9} /></button>
    </div>
  );
}

function Overlay({ kind, onClose }) {
  const titleMap = {
    search: '搜索',
    notifications: '通知',
    transfer: '传输状态',
    upload: '上传',
    download: '下载',
    backup: '备份',
    share: '共享',
    create: '新建任务',
    filter: '筛选',
    'device-menu': '设备菜单',
    'device-add': '添加设备',
  };

  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={titleMap[kind] || '操作'}>
      <button type="button" className="overlay-backdrop" aria-label="关闭" onClick={onClose} />
      <div className="sheet">
        <div className="sheet-head">
          <strong>{titleMap[kind] || '操作'}</strong>
          <IconButton label="关闭" onClick={onClose}><X size={21} /></IconButton>
        </div>
        {kind === 'search' ? (
          <label className="sheet-search">
            <Search size={20} />
            <input autoFocus placeholder="搜索文件、影片、设备..." />
          </label>
        ) : (
          <div className="sheet-actions">
            <button type="button"><Upload size={20} />上传文件</button>
            <button type="button"><ArrowDownToLine size={20} />添加下载</button>
            <button type="button"><BackupIcon size={20} />开启备份</button>
          </div>
        )}
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
