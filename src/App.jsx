import { useState, useEffect } from 'react';
import './App.css';
import { supabase } from './supabaseClient';

function App() {
  // 状态1：记录用户是否点击了进入按钮
  const [isEntered, setIsEntered] = useState(false);
  
  // 状态2：当前打开了哪个分类？
  const [activeCard, setActiveCard] = useState(null);

  // 状态3：用来存放从 Supabase 加载进来的图片列表
  const [photoList, setPhotoList] = useState([]);

  // 当打开“吊图”时，自动去 Supabase 的 photos 存储桶加载图片列表
  useEffect(() => {
    if (activeCard === 'photos') {
      fetchPhotos();
    }
  }, [activeCard]);

  // 从 Supabase 存储桶获取图片
  const fetchPhotos = async () => {
    const { data, error } = await supabase.storage.from('photos').list();
    if (error) {
      console.error('获取图片失败:', error);
    } else {
      setPhotoList(data);
    }
  };

  // 上传图片的处理函数
  const handlePhotoUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // 用当前时间戳给文件改名，防止名字冲突
    const fileName = `${Date.now()}-${file.name}`;
    
    const { data, error } = await supabase.storage.from('photos').upload(fileName, file);

    if (error) {
      alert('上传失败: ' + error.message);
    } else {
      alert('图片上传成功！');
      fetchPhotos(); // 上传成功后刷新列表
    }
  };

  // === 页面 1: 首页欢迎页 ===
  if (!isEntered) {
    return (
      <div className="home">
        <div className="glass-panel">
          <h1>Hina</h1>
          <h2>Welcome to My Website</h2>
          <button className="glass-button" onClick={() => setIsEntered(true)}>
            进入网站
          </button>
        </div>
      </div>
    );
  }

  // === 页面 2: 具体的内容展示页 ===
  if (activeCard) {
    const getTitle = () => {
      switch(activeCard) {
        case 'photos': return '🖼️ 吊图';
        case 'links': return '🔗 神秘网站';
        default: return '内容详情';
      }
    };

    return (
      <div className="home">
        <div className="glass-panel gallery-panel">
          <div className="gallery-header">
            <h2>{getTitle()}</h2>
            <button className="glass-button small-btn" onClick={() => setActiveCard(null)}>
              返回上一级
            </button>
          </div>
          
          <div className="content-area">
            
            {/* 1. 神秘网站 */}
            {activeCard === 'links' ? (
              <div className="links-container">
                <a href=" " target="_blank" rel="noreferrer" className="glass-button link-item">
                  📺 哔哩哔哩
                </a >
                <a href="https://store.steampowered.com/" target="_blank" rel="noreferrer" className="glass-button link-item">
                  🎮 Steam
                </a >
                <a href="https://www.douyin.com/" target="_blank" rel="noreferrer" className="glass-button link-item">
                  🎵 抖音
                </a >
                <a href="https://hanimeone.me/" target="_blank" rel="noreferrer" className="glass-button link-item">
                  🌟 Hanime
                </a >
              </div>
            
            /* 2. 吊图板块 (包含上传按钮 + 图片列表渲染) */
            ) : activeCard === 'photos' ? (
              <div className="photos-container">
                {/* 上传新图片的按钮卡片 */}
                <label className="glass-button photo-item upload-trigger">
                  <span className="photo-icon">➕</span>
                  <span className="photo-name">上传新图片</span>
                  <input 
                    type="file" 
                    accept="image/*" 
                    style={{ display: 'none' }} 
                    onChange={handlePhotoUpload} 
                  />
                </label>

                {/* 动态渲染后台存储桶里的图片 */}
                {photoList.map((item) => {
                  const { data } = supabase.storage.from('photos').getPublicUrl(item.name);
                  return (
                    <div key={item.name} className="glass-button photo-item">
                      <a href={data.publicUrl} target="_blank" rel="noreferrer">
                        < img src={data.publicUrl} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '8px' }} />
                      </a >
                    </div>
                  );
                })}
              </div>

            /* 3. 其他默认提示 */
            ) : (
              <p className="empty-tips">这里现在还是空的，以后可以放你们的 {getTitle()} 呀~</p >
            )}
            
          </div>
        </div>
      </div>
    );
  }

  // === 页面 3: 内部收藏夹页面 (网格) ===
  return (
    <div className="home">
      <div className="glass-panel gallery-panel">
        
        <div className="gallery-header">
          <h2>收藏夹</h2>
          <button className="glass-button small-btn" onClick={() => setIsEntered(false)}>
            返回首页
          </button>
        </div>

        <div className="gallery-grid">
          <div className="glass-card" onClick={() => setActiveCard('photos')}>
            <span className="card-icon">🖼️</span>
            <p>吊图</p >
          </div>
          
          <div className="glass-card" onClick={() => setActiveCard('links')}>
            <span className="card-icon">🔗</span>
            <p>神秘网站</p >
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
