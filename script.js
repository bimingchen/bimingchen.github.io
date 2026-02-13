class CommunityApp {
    constructor() {
        this.currentUser = null;
        this.posts = [];
        this.users = [];
        this.messages = [];
        this.currentMailTab = 'inbox';
        this.init();
    }

    init() {
        this.loadFromStorage();
        this.bindEvents();
        this.checkAuthStatus();
    }

    loadFromStorage() {
        const savedCurrentUser = localStorage.getItem('bridgeCurrentUser');
        const savedPosts = localStorage.getItem('bridgePosts');
        const savedUsers = localStorage.getItem('bridgeUsers');
        const savedMessages = localStorage.getItem('bridgeMessages');
        
        if (savedCurrentUser) {
            this.currentUser = JSON.parse(savedCurrentUser);
        }
        
        if (savedPosts) {
            this.posts = JSON.parse(savedPosts);
        }
        
        if (savedUsers) {
            this.users = JSON.parse(savedUsers);
        }
        
        if (savedMessages) {
            this.messages = JSON.parse(savedMessages);
        }
    }

    saveToStorage() {
        if (this.currentUser) {
            localStorage.setItem('bridgeCurrentUser', JSON.stringify(this.currentUser));
        }
        localStorage.setItem('bridgePosts', JSON.stringify(this.posts));
        localStorage.setItem('bridgeUsers', JSON.stringify(this.users));
        localStorage.setItem('bridgeMessages', JSON.stringify(this.messages));
    }

    bindEvents() {
        // 选项卡切换
        document.getElementById('loginTab').addEventListener('click', () => {
            this.switchTab('login');
        });
        
        document.getElementById('registerTab').addEventListener('click', () => {
            this.switchTab('register');
        });

        // 登录表单
        document.getElementById('loginFormElement').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        // 注册表单
        document.getElementById('registerFormElement').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleRegister();
        });

        // 头像预览
        document.getElementById('avatarInput').addEventListener('change', (e) => {
            this.handleAvatarPreview(e);
        });

        // 发布动态按钮
        document.getElementById('createPostBtn').addEventListener('click', () => {
            this.showPostModal();
        });

        // 发布动态表单
        document.getElementById('postForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handlePostSubmit();
        });

        // 关闭弹窗
        document.getElementById('closeModalBtn').addEventListener('click', () => {
            this.hidePostModal();
        });

        // 点击弹窗外部关闭
        document.getElementById('postModal').addEventListener('click', (e) => {
            if (e.target.id === 'postModal') {
                this.hidePostModal();
            }
        });

        // 点击页面其他地方关闭下拉菜单
        document.addEventListener('click', (e) => {
            // 如果点击的是下拉菜单按钮，不隐藏下拉菜单（这些按钮有单独的事件处理）
            if (e.target.id === 'dropdownLogout' || e.target.id === 'dropdownSettings' || e.target.id === 'dropdownAllUsers') {
                return;
            }
            
            // 如果点击的是头像容器内的任何元素（包括头像和下拉菜单），不隐藏下拉菜单
            if (e.target.closest('.avatar-container')) {
                return;
            }
            
            // 否则，隐藏下拉菜单
            this.hideUserDropdown();
        });



        // 头像点击显示下拉菜单
        document.getElementById('userAvatar').addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggleUserDropdown();
        });

        // 下拉菜单主页按钮 - 使用事件委托
        document.addEventListener('click', (e) => {
            if (e.target && e.target.id === 'dropdownHome') {
                e.preventDefault();
                e.stopPropagation();
                this.hideUserDropdown();
                this.showCommunityInterface();
            }
        });

        // 下拉菜单全部用户按钮 - 使用事件委托
        document.addEventListener('click', (e) => {
            if (e.target && e.target.id === 'dropdownAllUsers') {
                e.preventDefault();
                e.stopPropagation();
                this.hideUserDropdown();
                this.showAllUsersInterface();
            }
        });

        // 下拉菜单设置按钮 - 使用事件委托
        document.addEventListener('click', (e) => {
            if (e.target && e.target.id === 'dropdownSettings') {
                e.preventDefault();
                e.stopPropagation();
                this.hideUserDropdown();
                this.showSettingsInterface();
            }
        });

        // 下拉菜单退出按钮 - 使用事件委托
        document.addEventListener('click', (e) => {
            if (e.target && e.target.id === 'dropdownLogout') {
                e.preventDefault();
                e.stopPropagation();
                this.hideUserDropdown();
                this.handleLogout();
            }
        });



        // 私信弹窗相关
        document.getElementById('closeMessageModalBtn').addEventListener('click', () => {
            this.hideMessageModal();
        });

        document.getElementById('messageModal').addEventListener('click', (e) => {
            if (e.target.id === 'messageModal') {
                this.hideMessageModal();
            }
        });

        document.getElementById('messageForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSendMessage();
        });

        // 设置表单
        document.getElementById('settingsForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSettingsSave();
        });

        // 取消设置
        document.getElementById('cancelSettings').addEventListener('click', () => {
            this.showCommunityInterface();
        });

        // 设置头像预览
        document.getElementById('settingsAvatar').addEventListener('change', (e) => {
            this.handleSettingsAvatarPreview(e);
        });

        // 邮箱图标点击事件
        document.getElementById('mailIcon').addEventListener('click', (e) => {
            e.stopPropagation();
            this.showMailInterface();
        });

        // 邮箱选项卡切换
        document.getElementById('inboxTab').addEventListener('click', () => {
            this.switchMailTab('inbox');
        });
        
        document.getElementById('sentTab').addEventListener('click', () => {
            this.switchMailTab('sent');
        });

        // 点击页面其他地方关闭成员下拉菜单
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.title-container')) {
                this.hideMembersDropdown();
            }
        });
    }

    switchTab(tab) {
        const loginTab = document.getElementById('loginTab');
        const registerTab = document.getElementById('registerTab');
        const loginForm = document.getElementById('loginForm');
        const registerForm = document.getElementById('registerForm');

        if (tab === 'login') {
            loginTab.classList.add('active');
            registerTab.classList.remove('active');
            loginForm.style.display = 'block';
            registerForm.style.display = 'none';
        } else {
            loginTab.classList.remove('active');
            registerTab.classList.add('active');
            loginForm.style.display = 'none';
            registerForm.style.display = 'block';
        }
    }

    handleLogin() {
        const username = document.getElementById('loginUsername').value.trim();
        const password = document.getElementById('loginPassword').value;

        if (!username || !password) {
            this.showMessage('请输入用户名和密码', 'error');
            return;
        }

        const user = this.users.find(u => u.username === username && u.password === password);
        
        if (user) {
            this.currentUser = user;
            this.saveToStorage();
            this.showCommunityInterface();
            this.showMessage('登录成功！', 'success');
        } else {
            this.showMessage('用户名或密码错误', 'error');
        }
    }

    handleRegister() {
        const username = document.getElementById('registerUsername').value.trim();
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        const avatarFile = document.getElementById('avatarInput').files[0];
        const phone = document.getElementById('phoneInput').value.trim();
        const wechat = document.getElementById('wechatInput').value.trim();
        const qq = document.getElementById('qqInput').value.trim();

        if (!username || !password) {
            this.showMessage('请填写用户名和密码', 'error');
            return;
        }

        if (password.length < 6) {
            this.showMessage('密码至少需要6位', 'error');
            return;
        }

        if (password !== confirmPassword) {
            this.showMessage('两次输入的密码不一致', 'error');
            return;
        }



        if (this.users.some(u => u.username === username)) {
            this.showMessage('用户名已存在', 'error');
            return;
        }

        if (avatarFile) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const newUser = {
                    username: username,
                    password: password,
                    avatar: e.target.result,
                    phone: phone || '未设置',
                    wechat: wechat || '未设置',
                    qq: qq || '未设置',
                    joinTime: new Date().toISOString()
                };

                this.users.push(newUser);
                this.currentUser = newUser;
                this.saveToStorage();
                this.showCommunityInterface();
                this.showMessage('注册成功！欢迎加入桥梁网！', 'success');
            };
            reader.readAsDataURL(avatarFile);
        } else {
            // 使用默认头像
            const newUser = {
                username: username,
                password: password,
                avatar: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiByeD0iNTAiIGZpbGw9IiM2NjdlZWEiLz4KPGNpcmNsZSBjeD0iNTAiIGN5PSI0MCIgcj0iMTUiIGZpbGw9IndoaXRlIi8+CjxwYXRoIGQ9Ik0zMCA3MEMzMCA1NSAzNSA1MCA1MCA1MEM2NSA1MCA3MCA1NSA3MCA3MFY4MEgzMFY3MFoiIGZpbGw9IndoaXRlIi8+Cjwvc3ZnPgo=',
                phone: phone || '未设置',
                wechat: wechat || '未设置',
                qq: qq || '未设置',
                joinTime: new Date().toISOString()
            };

            this.users.push(newUser);
            this.currentUser = newUser;
            this.saveToStorage();
            this.showCommunityInterface();
            this.showMessage('注册成功！欢迎加入桥梁网！', 'success');
        }
    }

    handleAvatarPreview(e) {
        const file = e.target.files[0];
        const preview = document.getElementById('avatarPreview');
        
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                preview.innerHTML = `<img src="${e.target.result}" alt="头像预览">`;
                preview.style.display = 'block';
            };
            reader.readAsDataURL(file);
        }
    }

    showPostModal() {
        document.getElementById('postModal').style.display = 'flex';
        document.getElementById('postContent').value = '';
        document.getElementById('postContent').focus();
    }

    hidePostModal() {
        document.getElementById('postModal').style.display = 'none';
        document.getElementById('postContent').value = '';
    }

    handlePostSubmit() {
        const content = document.getElementById('postContent').value.trim();
        
        if (!content) {
            this.showMessage('请输入动态内容', 'error');
            return;
        }

        const post = {
            id: Date.now(),
            content: content,
            author: {
                username: this.currentUser.username,
                avatar: this.currentUser.avatar,
                phone: this.currentUser.phone,
                wechat: this.currentUser.wechat,
                qq: this.currentUser.qq
            },
            timestamp: new Date().toISOString()
        };

        this.posts.unshift(post);
        this.saveToStorage();
        this.renderPosts();
        
        // 关闭弹窗并清空表单
        this.hidePostModal();
        this.showMessage('动态发布成功！', 'success');
    }

    handleLogout() {
        if (confirm('确定要退出登录吗？')) {
            this.hideUserDropdown();
            localStorage.removeItem('bridgeCurrentUser');
            this.currentUser = null;
            this.showAuthInterface();
            this.showMessage('已退出登录', 'info');
        }
    }

    checkAuthStatus() {
        if (this.currentUser) {
            this.showCommunityInterface();
            this.updateMailNotification();
        } else {
            this.showAuthInterface();
        }
    }

    showAuthInterface() {
        document.getElementById('authSection').style.display = 'block';
        document.getElementById('communitySection').style.display = 'none';
        document.getElementById('settingsSection').style.display = 'none';
        document.getElementById('userInfo').style.display = 'none';
        document.getElementById('postModal').style.display = 'none';
    }

    toggleUserDropdown() {
        const dropdown = document.getElementById('userDropdown');
        const computedStyle = window.getComputedStyle(dropdown);
        if (computedStyle.display === 'none') {
            dropdown.style.display = 'block';
        } else {
            dropdown.style.display = 'none';
        }
    }

    hideUserDropdown() {
        document.getElementById('userDropdown').style.display = 'none';
    }

    showCommunityInterface() {
        document.getElementById('authSection').style.display = 'none';
        document.getElementById('communitySection').style.display = 'block';
        document.getElementById('mailSection').style.display = 'none';
        document.getElementById('settingsSection').style.display = 'none';
        document.getElementById('allUsersSection').style.display = 'none';
        document.getElementById('userInfo').style.display = 'flex';
        
        // 更新用户信息显示
        document.getElementById('userAvatar').src = this.currentUser.avatar;
        document.getElementById('userName').textContent = this.currentUser.username;
        
        this.renderPosts();
        this.updateMailNotification();
    }

    renderPosts() {
        const postsList = document.getElementById('postsList');
        
        if (this.posts.length === 0) {
            postsList.innerHTML = '<div class="empty-state">暂无动态，快来发布第一条动态吧！</div>';
            return;
        }

        postsList.innerHTML = this.posts.map(post => {
            const isOwnPost = post.author.username === this.currentUser.username;
            
            return `
                <div class="post-item">
                    <div class="post-header">
                        <img src="${post.author.avatar}" alt="${post.author.username}" class="post-avatar">
                        <span class="post-username">${post.author.username}</span>
                        <span class="post-time">${this.formatTime(post.timestamp)}</span>
                        ${isOwnPost ? `<button class="delete-btn" onclick="app.deletePost(${post.id})" title="删除动态">🗑️</button>` : ''}
                    </div>
                    <div class="post-content">${this.escapeHtml(post.content)}</div>
                    <div class="post-contacts">
                        ${isOwnPost ? 
                            (post.author.phone !== '未设置' ? `<div class="contact-item">📞 ${post.author.phone}</div>` : '') :
                            (post.author.phone !== '未设置' ? `<button class="contact-request" onclick="app.requestContactInfo('${post.author.username}', 'phone')">📞 查看电话</button>` : '<div class="contact-hidden">📞 未设置电话</div>')
                        }
                        ${isOwnPost ? 
                            (post.author.wechat !== '未设置' ? `<div class="contact-item">💬 ${post.author.wechat}</div>` : '') :
                            (post.author.wechat !== '未设置' ? `<button class="contact-request" onclick="app.requestContactInfo('${post.author.username}', 'wechat')">💬 查看微信</button>` : '<div class="contact-hidden">💬 未设置微信</div>')
                        }
                        ${isOwnPost ? 
                            (post.author.qq !== '未设置' ? `<div class="contact-item">🐧 ${post.author.qq}</div>` : '') :
                            (post.author.qq !== '未设置' ? `<button class="contact-request" onclick="app.requestContactInfo('${post.author.username}', 'qq')">🐧 查看QQ</button>` : '<div class="contact-hidden">🐧 未设置QQ</div>')
                        }
                    </div>
                </div>
            `;
        }).join('');
    }

    formatTime(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now - date;
        
        if (diff < 60000) return '刚刚';
        if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前`;
        if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前`;
        if (diff < 604800000) return `${Math.floor(diff / 86400000)}天前`;
        
        return date.toLocaleDateString('zh-CN');
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    showAllUsersInterface() {
        document.getElementById('communitySection').style.display = 'none';
        document.getElementById('settingsSection').style.display = 'none';
        document.getElementById('allUsersSection').style.display = 'block';
        document.getElementById('postModal').style.display = 'none';
        
        this.renderAllUsers();
    }

    showSettingsInterface() {
        document.getElementById('communitySection').style.display = 'none';
        document.getElementById('settingsSection').style.display = 'block';
        document.getElementById('allUsersSection').style.display = 'none';
        document.getElementById('postModal').style.display = 'none';
        
        // 填充当前信息
        document.getElementById('settingsUsername').value = this.currentUser.username;
        document.getElementById('currentAvatar').src = this.currentUser.avatar;
        document.getElementById('settingsPhone').value = this.currentUser.phone !== '未设置' ? this.currentUser.phone : '';
        document.getElementById('settingsWechat').value = this.currentUser.wechat !== '未设置' ? this.currentUser.wechat : '';
        document.getElementById('settingsQQ').value = this.currentUser.qq !== '未设置' ? this.currentUser.qq : '';
        document.getElementById('settingsPassword').value = '';
        document.getElementById('settingsConfirmPassword').value = '';
    }

    renderAllUsers() {
        const allUsersGrid = document.getElementById('allUsersGrid');
        
        if (this.users.length === 0) {
            allUsersGrid.innerHTML = '<div class="empty-users">暂无用户</div>';
            return;
        }

        allUsersGrid.innerHTML = this.users.map(user => {
            const joinTime = new Date(user.joinTime);
            const joinDate = joinTime.toLocaleDateString('zh-CN');
            const isCurrentUser = user.username === this.currentUser.username;
            
            return `
                <div class="user-card">
                    <img src="${user.avatar}" alt="${user.username}" class="user-card-avatar">
                    <div class="user-card-name">${user.username}</div>
                    <div class="user-card-join-time">加入时间: ${joinDate}</div>
                    <div class="user-card-actions">
                        ${isCurrentUser ? 
                            '<span style="color: #667eea; font-weight: 500;">当前用户</span>' :
                            `<button class="user-card-btn" onclick="app.openMessageModal('${user.username}')">发私信</button>`
                        }
                    </div>
                </div>
            `;
        }).join('');
    }



    requestContactInfo(postAuthor, contactType) {
        const requestKey = `${this.currentUser.username}_${postAuthor}_${contactType}`;
        
        if (confirm(`向 ${postAuthor} 请求查看${contactType}？`)) {
            // 模拟发送请求（实际应用中需要服务器支持）
            this.showMessage(`已向 ${postAuthor} 发送查看${contactType}的请求`, 'info');
            
            // 模拟用户同意（实际应用中需要对方确认）
            setTimeout(() => {
                this.showContactInfo(postAuthor, contactType);
            }, 2000);
        }
    }

    deletePost(postId) {
        if (confirm('确定要删除这条动态吗？')) {
            const postIndex = this.posts.findIndex(post => post.id === postId);
            
            if (postIndex !== -1) {
                const post = this.posts[postIndex];
                
                // 检查是否是自己的动态
                if (post.author.username === this.currentUser.username) {
                    this.posts.splice(postIndex, 1);
                    this.saveToStorage();
                    this.renderPosts();
                    this.showMessage('动态已删除', 'success');
                } else {
                    this.showMessage('您只能删除自己的动态', 'error');
                }
            }
        }
    }

    showContactInfo(username, contactType) {
        const user = this.users.find(u => u.username === username);
        if (user && user[contactType] !== '未设置') {
            this.showMessage(`${username}的${contactType}: ${user[contactType]}`, 'success');
        } else {
            this.showMessage(`${username}未设置${contactType}`, 'info');
        }
    }

    toggleMembersDropdown() {
        const dropdown = document.getElementById('membersDropdown');
        if (dropdown.style.display === 'none') {
            this.showMembersDropdown();
        } else {
            this.hideMembersDropdown();
        }
    }

    showMembersDropdown() {
        const dropdown = document.getElementById('membersDropdown');
        dropdown.style.display = 'block';
        this.renderMembersList();
    }

    hideMembersDropdown() {
        const dropdown = document.getElementById('membersDropdown');
        dropdown.style.display = 'none';
    }

    renderMembersList() {
        const membersList = document.getElementById('membersList');
        
        // 过滤掉当前用户
        const otherUsers = this.users.filter(user => user.username !== this.currentUser.username);
        
        if (otherUsers.length === 0) {
            membersList.innerHTML = '<div class="empty-state">暂无其他成员</div>';
            return;
        }

        membersList.innerHTML = otherUsers.map(user => {
            const joinTime = new Date(user.joinTime);
            const memberSince = joinTime.toLocaleDateString('zh-CN');
            
            return `
                <div class="member-item" onclick="app.openMessageModal('${user.username}')">
                    <img src="${user.avatar}" alt="${user.username}" class="member-avatar">
                    <div class="member-info">
                        <div class="member-name">${user.username}</div>
                        <div class="member-status">加入时间: ${memberSince}</div>
                    </div>
                    <div class="member-action">发私信</div>
                </div>
            `;
        }).join('');
    }

    openMessageModal(username) {
        const user = this.users.find(u => u.username === username);
        if (!user) return;

        this.hideMembersDropdown();
        
        const modal = document.getElementById('messageModal');
        document.getElementById('messageModalTitle').textContent = `发送私信给 ${username}`;
        document.getElementById('messageUserAvatar').src = user.avatar;
        document.getElementById('messageUsername').textContent = username;
        document.getElementById('messageContent').value = '';
        
        modal.style.display = 'flex';
        this.renderMessageHistory(username);
        
        // 设置当前私信对象
        this.currentMessageTarget = username;
    }

    hideMessageModal() {
        document.getElementById('messageModal').style.display = 'none';
        this.currentMessageTarget = null;
    }

    renderMessageHistory(username) {
        const historyContainer = document.getElementById('messageHistory');
        const userMessages = this.messages.filter(msg => 
            (msg.from === this.currentUser.username && msg.to === username) ||
            (msg.from === username && msg.to === this.currentUser.username)
        );

        if (userMessages.length === 0) {
            historyContainer.innerHTML = '<div class="empty-state">暂无消息记录</div>';
            return;
        }

        // 按时间排序
        userMessages.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

        historyContainer.innerHTML = userMessages.map(msg => {
            const isSent = msg.from === this.currentUser.username;
            return `
                <div class="message-item ${isSent ? 'sent' : 'received'}">
                    <div class="message-content">${this.escapeHtml(msg.content)}</div>
                    <div class="message-time">${this.formatTime(msg.timestamp)}</div>
                </div>
            `;
        }).join('');

        // 滚动到底部
        historyContainer.scrollTop = historyContainer.scrollHeight;
    }

    handleSendMessage() {
        const content = document.getElementById('messageContent').value.trim();
        const target = this.currentMessageTarget;

        if (!content || !target) {
            this.showMessage('请输入消息内容', 'error');
            return;
        }

        const message = {
            id: Date.now(),
            from: this.currentUser.username,
            to: target,
            content: content,
            timestamp: new Date().toISOString(),
            read: false
        };

        this.messages.push(message);
        this.saveToStorage();

        // 清空输入框
        document.getElementById('messageContent').value = '';

        // 更新消息历史
        this.renderMessageHistory(target);
        
        // 更新邮箱通知
        this.updateMailNotification();
        
        this.showMessage('消息发送成功', 'success');
    }

    handleSettingsSave() {
        const username = document.getElementById('settingsUsername').value.trim();
        const avatarFile = document.getElementById('settingsAvatar').files[0];
        const phone = document.getElementById('settingsPhone').value.trim();
        const wechat = document.getElementById('settingsWechat').value.trim();
        const qq = document.getElementById('settingsQQ').value.trim();
        const password = document.getElementById('settingsPassword').value;
        const confirmPassword = document.getElementById('settingsConfirmPassword').value;

        // 验证用户名
        if (!username) {
            this.showMessage('用户名不能为空', 'error');
            return;
        }

        // 检查用户名是否重复（如果不是自己的话）
        if (username !== this.currentUser.username && this.users.some(u => u.username === username)) {
            this.showMessage('用户名已存在', 'error');
            return;
        }

        // 验证密码
        if (password && password.length < 6) {
            this.showMessage('密码至少需要6位', 'error');
            return;
        }

        if (password && password !== confirmPassword) {
            this.showMessage('两次输入的密码不一致', 'error');
            return;
        }

        // 更新用户信息
        const userIndex = this.users.findIndex(u => u.username === this.currentUser.username);
        
        if (avatarFile) {
            const reader = new FileReader();
            reader.onload = (e) => {
                this.updateUserProfile(userIndex, username, e.target.result, phone, wechat, qq, password);
            };
            reader.readAsDataURL(avatarFile);
        } else {
            this.updateUserProfile(userIndex, username, this.currentUser.avatar, phone, wechat, qq, password);
        }
    }

    updateUserProfile(userIndex, username, avatar, phone, wechat, qq, password) {
        const oldUsername = this.currentUser.username;
        
        // 更新用户数据
        this.users[userIndex].username = username;
        this.users[userIndex].avatar = avatar;
        this.users[userIndex].phone = phone || '未设置';
        this.users[userIndex].wechat = wechat || '未设置';
        this.users[userIndex].qq = qq || '未设置';
        
        if (password) {
            this.users[userIndex].password = password;
        }

        this.currentUser = this.users[userIndex];
        this.saveToStorage();
        
        // 更新显示
        document.getElementById('userAvatar').src = this.currentUser.avatar;
        document.getElementById('userName').textContent = this.currentUser.username;
        
        // 更新所有动态中的用户信息
        this.posts.forEach(post => {
            if (post.author.username === oldUsername) {
                post.author.username = username;
                post.author.avatar = avatar;
                post.author.phone = this.currentUser.phone;
                post.author.wechat = this.currentUser.wechat;
                post.author.qq = this.currentUser.qq;
            }
        });
        
        this.saveToStorage();
        this.hidePostModal();
        this.showCommunityInterface();
        this.showMessage('设置保存成功！', 'success');
    }

    handleSettingsAvatarPreview(e) {
        const file = e.target.files[0];
        const preview = document.getElementById('settingsAvatarPreview');
        
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                preview.innerHTML = `<img src="${e.target.result}" alt="头像预览">`;
                preview.style.display = 'block';
            };
            reader.readAsDataURL(file);
        }
    }

    showMailInterface() {
        document.getElementById('authSection').style.display = 'none';
        document.getElementById('communitySection').style.display = 'none';
        document.getElementById('mailSection').style.display = 'block';
        document.getElementById('settingsSection').style.display = 'none';
        document.getElementById('allUsersSection').style.display = 'none';
        document.getElementById('userInfo').style.display = 'flex';
        
        this.renderMailList();
        this.updateMailNotification();
    }

    switchMailTab(tab) {
        const inboxTab = document.getElementById('inboxTab');
        const sentTab = document.getElementById('sentTab');
        
        if (tab === 'inbox') {
            inboxTab.classList.add('active');
            sentTab.classList.remove('active');
            this.currentMailTab = 'inbox';
        } else {
            inboxTab.classList.remove('active');
            sentTab.classList.add('active');
            this.currentMailTab = 'sent';
        }
        
        this.renderMailList();
    }

    renderMailList() {
        const mailList = document.getElementById('mailList');
        let filteredMessages = [];
        
        if (this.currentMailTab === 'inbox') {
            filteredMessages = this.messages.filter(msg => msg.to === this.currentUser.username);
        } else {
            filteredMessages = this.messages.filter(msg => msg.from === this.currentUser.username);
        }
        
        if (filteredMessages.length === 0) {
            mailList.innerHTML = '<div class="empty-mail">暂无消息</div>';
            return;
        }
        
        // 按时间倒序排列（最新消息在前）
        filteredMessages.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        
        mailList.innerHTML = filteredMessages.map(msg => {
            const isRead = msg.read || false;
            const isInbox = this.currentMailTab === 'inbox';
            
            return `
                <div class="mail-item ${!isRead && isInbox ? 'unread' : ''}" onclick="app.openMessageFromMail('${msg.from}', '${msg.to}', '${msg.id}')">
                    <div class="mail-header">
                        <span class="${isInbox ? 'mail-from' : 'mail-to'}">
                            ${isInbox ? '来自: ' + msg.from : '发送给: ' + msg.to}
                        </span>
                        <span class="mail-time">${this.formatTime(msg.timestamp)}</span>
                    </div>
                    <div class="mail-content">${this.escapeHtml(msg.content)}</div>
                </div>
            `;
        }).join('');
    }

    openMessageFromMail(from, to, messageId) {
        // 标记消息为已读
        const message = this.messages.find(msg => msg.id == messageId);
        if (message && !message.read) {
            message.read = true;
            this.saveToStorage();
            this.updateMailNotification();
        }
        
        // 打开私信窗口
        const targetUser = from === this.currentUser.username ? to : from;
        this.openMessageModal(targetUser);
    }

    updateMailNotification() {
        const notification = document.getElementById('mailNotification');
        const unreadCount = this.messages.filter(msg => 
            msg.to === this.currentUser.username && !msg.read
        ).length;
        
        if (unreadCount > 0) {
            notification.style.display = 'block';
            notification.textContent = unreadCount > 9 ? '9+' : unreadCount.toString();
        } else {
            notification.style.display = 'none';
        }
    }

    showMessage(message, type = 'info') {
        // 创建消息元素
        const messageEl = document.createElement('div');
        messageEl.className = `message message-${type}`;
        messageEl.textContent = message;
        messageEl.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 8px;
            color: white;
            font-weight: 600;
            z-index: 1000;
            animation: slideIn 0.3s ease;
            max-width: 300px;
        `;

        // 设置背景色
        const colors = {
            success: 'linear-gradient(135deg, #28a745, #20c997)',
            error: 'linear-gradient(135deg, #dc3545, #c82333)',
            info: 'linear-gradient(135deg, #17a2b8, #138496)'
        };
        messageEl.style.background = colors[type] || colors.info;

        // 添加动画样式
        if (!document.querySelector('#message-animations')) {
            const style = document.createElement('style');
            style.id = 'message-animations';
            style.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(messageEl);

        // 3秒后自动移除
        setTimeout(() => {
            messageEl.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (messageEl.parentNode) {
                    messageEl.parentNode.removeChild(messageEl);
                }
            }, 300);
        }, 3000);
    }
}

// 启动应用
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new CommunityApp();
});