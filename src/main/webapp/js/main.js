// =============================================
// 图书管理系统 - 最终完整版JavaScript
// 包含所有功能 + 用户评论功能
// =============================================

// ========== 图书列表 + 搜索功能（完整版） ==========

/**
 * 显示图书列表
 */
function showBooks() {
    $.ajax({
        url: 'book/list',
        type: 'GET',
        success: function(data) {
            if (data.success) {
                displayBooks(data.data);
            } else {
                alert('加载失败：' + data.message);
            }
        },
        error: function() {
            alert('加载失败，请检查网络连接');
        }
    });
}

/**
 * 显示图书列表（带搜索框）
 */
function displayBooks(books) {
    let html = `
        <div class="panel">
            <h2>📚 图书列表</h2>
            
            <!-- 搜索框 -->
            <div style="margin-bottom: 20px;">
                <input type="text" 
                       id="searchKeyword" 
                       placeholder="输入书名、作者或出版社搜索..." 
                       style="width: 300px; padding: 8px; border: 1px solid #ddd; border-radius: 4px; font-size: 14px;">
                <button class="btn btn-primary" onclick="searchBooks()">🔍 搜索</button>
                <button class="btn btn-secondary" onclick="showBooks()">🔄 显示全部</button>
            </div>
            
            <table class="table">
                <thead>
                    <tr>
                        <th>书名</th>
                        <th>作者</th>
                        <th>出版社</th>
                        <th>分类</th>
                        <th>库存</th>
                        <th>操作</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    if (books && books.length > 0) {
        books.forEach(function(book) {
            html += `
                <tr>
                    <td>${book.bookName}</td>
                    <td>${book.author}</td>
                    <td>${book.publisher}</td>
                    <td>${book.category ? book.category.categoryName : '-'}</td>
                    <td>${book.stock}</td>
                    <td>
                        ${book.stock > 0 ? 
                            `<button class="btn btn-primary btn-sm" onclick="borrowBook(${book.bookId})">借阅</button>` : 
                            `<button class="btn btn-warning btn-sm" onclick="reserveBook(${book.bookId}, '${book.bookName}')">预约</button>`
                        }
                        <button class="btn btn-secondary btn-sm" onclick="showBookReviews(${book.bookId}, '${book.bookName}')">查看评论</button>
                        <button class="btn btn-success btn-sm" onclick="showAddReviewForm(${book.bookId}, '${book.bookName}')">写评论</button>
                    </td>
                </tr>
            `;
        });
    } else {
        html += '<tr><td colspan="6" style="text-align:center">暂无图书</td></tr>';
    }
    
    html += `
                </tbody>
            </table>
        </div>
    `;
    
    document.getElementById('content').innerHTML = html;
    
    // 绑定回车键搜索
    const searchInput = document.getElementById('searchKeyword');
    if (searchInput) {
        searchInput.onkeypress = function(e) {
            if (e.keyCode === 13 || e.which === 13) {
                searchBooks();
            }
        };
    }
}

/**
 * 搜索图书
 */
function searchBooks() {
    const keyword = document.getElementById('searchKeyword').value.trim();
    
    if (!keyword) {
        showMessage('error', '请输入搜索关键词');
        return;
    }
    
    $.ajax({
        url: 'book/search',
        type: 'GET',
        data: { keyword: keyword },
        success: function(data) {
            if (data.success) {
                if (data.data && data.data.length > 0) {
                    displayBooks(data.data);
                    showMessage('success', '找到 ' + data.data.length + ' 本相关图书');
                } else {
                    displayBooks([]);
                    showMessage('error', '未找到相关图书');
                }
            } else {
                showMessage('error', data.message);
            }
        },
        error: function() {
            showMessage('error', '搜索失败，请检查网络连接');
        }
    });
}

/**
 * 借阅图书
 */
function borrowBook(bookId) {
    if (confirm('确定要借阅这本书吗？')) {
        $.ajax({
            url: 'borrow/borrow',
            type: 'POST',
            data: { bookId: bookId },
            success: function(data) {
                if (data.success) {
                    showMessage('success', '借阅成功');
                    showBooks();
                } else {
                    showMessage('error', data.message);
                }
            },
            error: function() {
                showMessage('error', '借阅失败');
            }
        });
    }
}

// 辅助函数：显示消息
function showMessage(type, message) {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'message-box ' + type;
    msgDiv.textContent = (type === 'success' ? '✓ ' : '✗ ') + message;
    document.body.appendChild(msgDiv);
    
    setTimeout(function() {
        msgDiv.remove();
    }, 3000);
}

// ========== 原有功能：我的借阅（修复版） ==========
function showMyRecords() {
    $.ajax({
        url: 'borrow/myRecords',
        type: 'GET',
        success: function(data) {
            if (data.success) {
                displayMyRecords(data.data);
            } else {
                showMessage('error', data.message);
            }
        },
        error: function() {
            showMessage('error', '加载失败');
        }
    });
}

function displayMyRecords(records) {
    let html = `
        <div class="panel">
            <h2 style="margin-bottom: 20px;">我的借阅记录</h2>
            <table class="table">
                <thead>
                    <tr>
                        <th style="width: 20%;">书名</th>
                        <th style="width: 15%;">借阅日期</th>
                        <th style="width: 15%;">应还日期</th>
                        <th style="width: 15%;">实还日期</th>
                        <th style="width: 10%;">状态</th>
                        <th style="width: 10%;">操作</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    if (records && records.length > 0) {
        records.forEach(function(record) {
            let isReturned = record.actualReturnDate && record.actualReturnDate !== null;
            
            let borrowDateStr = formatDateSafe(record.borrowDate);
            let returnDateStr = formatDateSafe(record.returnDate);
            let actualReturnDateStr = isReturned ? formatDateSafe(record.actualReturnDate) : '-';
            
            let status = '';
            let statusColor = '';
            
            if (isReturned) {
                if (record.status === 2) {
                    status = '逾期归还';
                    statusColor = 'orange';
                } else {
                    status = '已归还';
                    statusColor = 'green';
                }
            } else {
                if (record.returnDate && isOverdue(record.returnDate)) {
                    status = '已逾期';
                    statusColor = 'red';
                } else {
                    status = '借阅中';
                    statusColor = 'blue';
                }
            }
            
            html += `
                <tr>
                    <td>${record.book ? record.book.bookName : '-'}</td>
                    <td>${borrowDateStr}</td>
                    <td>${returnDateStr}</td>
                    <td>${actualReturnDateStr}</td>
                    <td style="color: ${statusColor}"><strong>${status}</strong></td>
                    <td>
                        ${!isReturned ? 
                            `<button class="btn btn-success btn-sm" onclick="returnBook(${record.recordId})">归还</button>` : 
                            '-'
                        }
                    </td>
                </tr>
            `;
        });
    } else {
        html += '<tr><td colspan="6" style="text-align:center">暂无借阅记录</td></tr>';
    }
    
    html += '</tbody></table></div>';
    document.getElementById('content').innerHTML = html;
}

function returnBook(recordId) {
    if (confirm('确定要归还这本书吗？')) {
        $.ajax({
            url: 'borrow/return',
            type: 'POST',
            data: { recordId: recordId },
            success: function(data) {
                if (data.success) {
                    showMessage('success', '归还成功');
                    showMyRecords();
                } else {
                    showMessage('error', data.message);
                }
            },
            error: function() {
                showMessage('error', '归还失败');
            }
        });
    }
}

function isOverdue(returnDate) {
    if (!returnDate) return false;
    try {
        return new Date(returnDate) < new Date();
    } catch(e) {
        return false;
    }
}

// ========== 原有功能：所有借阅记录（管理员） ==========
function showAllRecords() {
    $.ajax({
        url: 'borrow/allRecords',
        type: 'GET',
        success: function(data) {
            if (data.success) {
                displayAllRecords(data.data);
            } else {
                showMessage('error', data.message);
            }
        },
        error: function() {
            showMessage('error', '加载失败');
        }
    });
}

function displayAllRecords(records) {
    let html = `
        <div class="panel">
            <h2>所有借阅记录</h2>
            <table class="table">
                <thead>
                    <tr>
                        <th>用户</th>
                        <th>书名</th>
                        <th>借阅日期</th>
                        <th>应还日期</th>
                        <th>实还日期</th>
                        <th>状态</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    if (records && records.length > 0) {
        records.forEach(function(record) {
            let isReturned = record.actualReturnDate && record.actualReturnDate !== null;
            
            let status = '';
            let statusColor = '';
            
            if (isReturned) {
                if (record.status === 2) {
                    status = '逾期归还';
                    statusColor = 'orange';
                } else {
                    status = '已归还';
                    statusColor = 'green';
                }
            } else {
                if (record.returnDate && isOverdue(record.returnDate)) {
                    status = '已逾期';
                    statusColor = 'red';
                } else {
                    status = '借阅中';
                    statusColor = 'blue';
                }
            }
            
            html += `
                <tr>
                    <td>${record.user ? record.user.username : '-'}</td>
                    <td>${record.book ? record.book.bookName : '-'}</td>
                    <td>${formatDateSafe(record.borrowDate)}</td>
                    <td>${formatDateSafe(record.returnDate)}</td>
                    <td>${isReturned ? formatDateSafe(record.actualReturnDate) : '-'}</td>
                    <td style="color: ${statusColor}"><strong>${status}</strong></td>
                </tr>
            `;
        });
    } else {
        html += '<tr><td colspan="6" style="text-align:center">暂无借阅记录</td></tr>';
    }
    
    html += '</tbody></table></div>';
    document.getElementById('content').innerHTML = html;
}

// ========== 原有功能：逾期记录（管理员） ==========
function showOverdueRecords() {
    $.ajax({
        url: 'borrow/overdueRecords',
        type: 'GET',
        success: function(data) {
            if (data.success) {
                displayOverdueRecords(data.data);
            } else {
                showMessage('error', data.message);
            }
        },
        error: function() {
            showMessage('error', '加载失败');
        }
    });
}

function displayOverdueRecords(records) {
    let html = `
        <div class="panel">
            <h2>逾期记录</h2>
            <table class="table">
                <thead>
                    <tr>
                        <th>用户</th>
                        <th>联系方式</th>
                        <th>书名</th>
                        <th>借阅日期</th>
                        <th>应还日期</th>
                        <th>逾期天数</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    if (records && records.length > 0) {
        records.forEach(function(record) {
            let overdueDays = 0;
            try {
                overdueDays = Math.floor((new Date() - new Date(record.returnDate)) / (1000 * 60 * 60 * 24));
            } catch(e) {
                overdueDays = 0;
            }
            
            html += `
                <tr>
                    <td>${record.user ? record.user.username : '-'}</td>
                    <td>${record.user ? record.user.phone : '-'}</td>
                    <td>${record.book ? record.book.bookName : '-'}</td>
                    <td>${formatDateSafe(record.borrowDate)}</td>
                    <td>${formatDateSafe(record.returnDate)}</td>
                    <td style="color: red"><strong>${overdueDays}天</strong></td>
                </tr>
            `;
        });
    } else {
        html += '<tr><td colspan="6" style="text-align:center">暂无逾期记录</td></tr>';
    }
    
    html += '</tbody></table></div>';
    document.getElementById('content').innerHTML = html;
}

// ========== 原有功能：用户管理（管理员） ==========
function showUserManage() {
    $.ajax({
        url: 'user/list',
        type: 'GET',
        success: function(data) {
            if (data.success) {
                displayUserManage(data.data);
            } else {
                showMessage('error', data.message);
            }
        },
        error: function() {
            showMessage('error', '加载失败');
        }
    });
}

function displayUserManage(users) {
    let html = '<div class="panel"><h2>用户管理</h2><table class="table"><thead><tr><th>用户名</th><th>真实姓名</th><th>联系方式</th><th>角色</th><th>操作</th></tr></thead><tbody>';
    
    if (users && users.length > 0) {
        users.forEach(function(user) {
            html += `<tr>
                <td>${user.username}</td>
                <td>${user.realName || '-'}</td>
                <td>${user.phone || '-'}</td>
                <td>${user.role ? user.role.roleName : '-'}</td>
                <td>
                    ${user.roleId !== 1 ? 
                        `<button class="btn btn-danger btn-sm" onclick="deleteUser(${user.userId})">删除</button>` : 
                        '-'
                    }
                </td>
            </tr>`;
        });
    } else {
        html += '<tr><td colspan="5" style="text-align:center">暂无用户</td></tr>';
    }
    
    html += '</tbody></table></div>';
    document.getElementById('content').innerHTML = html;
}

function deleteUser(userId) {
    if (confirm('确定要删除此用户吗？')) {
        $.ajax({
            url: 'user/delete',
            type: 'POST',
            data: { userId: userId },
            success: function(data) {
                if (data.success) {
                    showMessage('success', '删除成功');
                    showUserManage();
                } else {
                    showMessage('error', data.message);
                }
            },
            error: function() {
                showMessage('error', '删除失败');
            }
        });
    }
}

// ========== 新增功能11：图书入库管理 ==========
function showInventoryManage() {
    const content = document.getElementById('content');
    content.innerHTML = `
        <div class="panel">
            <h2>图书入库管理</h2>
            <form id="inventoryForm" class="form-horizontal">
                <div class="form-group">
                    <label>图书ID：</label>
                    <input type="number" id="invBookId" required>
                    <small>请输入已存在的图书ID</small>
                </div>
                <div class="form-group">
                    <label>入库数量：</label>
                    <input type="number" id="invQuantity" min="1" required>
                </div>
                <div class="form-group">
                    <label>供应商：</label>
                    <input type="text" id="invSupplier" class="form-control" placeholder="请输入供应商名称（选填）">
                </div>
                <div class="form-group">
                    <label>采购单价：</label>
                    <input type="number" id="invPrice" step="0.01" min="0" placeholder="选填">
                </div>
                <div class="form-group">
                    <label>备注：</label>
                    <textarea id="invRemark" rows="3" placeholder="选填"></textarea>
                </div>
                <div class="form-group">
                    <button type="submit" class="btn btn-primary">提交入库</button>
                    <button type="button" class="btn btn-secondary" onclick="showInventoryList()">查看入库记录</button>
                </div>
            </form>
        </div>
    `;
    
    document.getElementById('inventoryForm').onsubmit = function(e) {
        e.preventDefault();
        addInventory();
    };
}

function addInventory() {
    const inventory = {
        bookId: parseInt(document.getElementById('invBookId').value),
        quantity: parseInt(document.getElementById('invQuantity').value),
        supplier: document.getElementById('invSupplier').value,
        purchasePrice: parseFloat(document.getElementById('invPrice').value) || null,
        remark: document.getElementById('invRemark').value
    };
    
    $.ajax({
        url: 'inventory/add',
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(inventory),
        success: function(data) {
            if (data.success) {
                showMessage('success', data.message);
                document.getElementById('inventoryForm').reset();
            } else {
                showMessage('error', data.message);
            }
        },
        error: function() {
            showMessage('error', '入库失败，请检查网络连接');
        }
    });
}

// ========== 新增功能12：入库记录查询 ==========
function showInventoryList() {
    $.ajax({
        url: 'inventory/list',
        type: 'GET',
        success: function(data) {
            if (data.success) {
                displayInventoryList(data.data);
            } else {
                showMessage('error', data.message);
            }
        },
        error: function() {
            showMessage('error', '查询失败');
        }
    });
}

function displayInventoryList(inventories) {
    let html = `
        <div class="panel">
            <h2>入库记录查询</h2>
            <button class="btn btn-secondary" onclick="showInventoryManage()">返回入库管理</button>
            <table class="table">
                <thead>
                    <tr>
                        <th>入库ID</th>
                        <th>图书名称</th>
                        <th>入库数量</th>
                        <th>供应商</th>
                        <th>采购单价</th>
                        <th>总价</th>
                        <th>入库日期</th>
                        <th>操作员</th>
                        <th>备注</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    if (inventories && inventories.length > 0) {
        inventories.forEach(function(inv) {
            html += `
                <tr>
                    <td>${inv.inventoryId}</td>
                    <td>${inv.book ? inv.book.bookName : '-'}</td>
                    <td>${inv.quantity}</td>
                    <td>${inv.supplier || '-'}</td>
                    <td>${inv.purchasePrice ? '¥' + inv.purchasePrice.toFixed(2) : '-'}</td>
                    <td>${inv.totalPrice ? '¥' + inv.totalPrice.toFixed(2) : '-'}</td>
                    <td>${formatDateSafe(inv.inventoryDate)}</td>
                    <td>${inv.operator ? inv.operator.username : '-'}</td>
                    <td>${inv.remark || '-'}</td>
                </tr>
            `;
        });
    } else {
        html += '<tr><td colspan="9" style="text-align:center">暂无入库记录</td></tr>';
    }
    
    html += '</tbody></table></div>';
    document.getElementById('content').innerHTML = html;
}

// ========== 新增功能13：图书预约 ==========
function reserveBook(bookId, bookName) {
    if (confirm('确定要预约《' + bookName + '》吗？\n图书到货后将通知您取书。')) {
        const reservation = {
            bookId: bookId,
            remark: '用户预约'
        };
        
        $.ajax({
            url: 'reservation/add',
            type: 'POST',
            contentType: 'application/json',
            data: JSON.stringify(reservation),
            success: function(data) {
                if (data.success) {
                    showMessage('success', data.message);
                } else {
                    showMessage('error', data.message);
                }
            },
            error: function() {
                showMessage('error', '预约失败，请检查网络连接');
            }
        });
    }
}

// ========== 新增功能14：我的预约记录 ==========
function showMyReservations() {
    $.ajax({
        url: 'reservation/myReservations',
        type: 'GET',
        success: function(data) {
            if (data.success) {
                displayMyReservations(data.data);
            } else {
                showMessage('error', data.message);
            }
        },
        error: function() {
            showMessage('error', '查询失败');
        }
    });
}

function displayMyReservations(reservations) {
    let html = `
        <div class="panel">
            <h2>我的预约记录</h2>
            <table class="table">
                <thead>
                    <tr>
                        <th>预约ID</th>
                        <th>图书名称</th>
                        <th>作者</th>
                        <th>预约日期</th>
                        <th>状态</th>
                        <th>通知日期</th>
                        <th>失效日期</th>
                        <th>操作</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    if (reservations && reservations.length > 0) {
        reservations.forEach(function(res) {
            let statusText = '';
            let statusColor = '';
            let actionBtn = '';
            
            switch(res.status) {
                case 0:
                    statusText = '等待中';
                    statusColor = 'color: blue;';
                    actionBtn = `<button class="btn btn-sm btn-danger" onclick="cancelReservation(${res.reservationId})">取消预约</button>`;
                    break;
                case 1:
                    statusText = '已通知';
                    statusColor = 'color: green;';
                    actionBtn = '<span style="color: green;">请及时取书</span>';
                    break;
                case 2:
                    statusText = '已取消';
                    statusColor = 'color: gray;';
                    actionBtn = '-';
                    break;
                case 3:
                    statusText = '已完成';
                    statusColor = 'color: green;';
                    actionBtn = '-';
                    break;
            }
            
            html += `
                <tr>
                    <td>${res.reservationId}</td>
                    <td>${res.book ? res.book.bookName : '-'}</td>
                    <td>${res.book ? res.book.author : '-'}</td>
                    <td>${formatDateSafe(res.reservationDate)}</td>
                    <td style="${statusColor}"><strong>${statusText}</strong></td>
                    <td>${res.notifyDate ? formatDateSafe(res.notifyDate) : '-'}</td>
                    <td>${res.expireDate ? formatDateSafe(res.expireDate) : '-'}</td>
                    <td>${actionBtn}</td>
                </tr>
            `;
        });
    } else {
        html += '<tr><td colspan="8" style="text-align:center">暂无预约记录</td></tr>';
    }
    
    html += '</tbody></table></div>';
    document.getElementById('content').innerHTML = html;
}

function cancelReservation(reservationId) {
    const reason = prompt('请输入取消原因（可选）：');
    if (reason !== null) {
        $.ajax({
            url: 'reservation/cancel',
            type: 'POST',
            data: {
                reservationId: reservationId,
                cancelReason: reason || '用户取消'
            },
            success: function(data) {
                if (data.success) {
                    showMessage('success', data.message);
                    showMyReservations();
                } else {
                    showMessage('error', data.message);
                }
            },
            error: function() {
                showMessage('error', '取消失败');
            }
        });
    }
}

// ========== 新增功能15：预约管理（管理员） ==========
function showReservationManage() {
    $.ajax({
        url: 'reservation/list',
        type: 'GET',
        success: function(data) {
            if (data.success) {
                displayReservationManage(data.data);
            } else {
                showMessage('error', data.message);
            }
        },
        error: function() {
            showMessage('error', '查询失败');
        }
    });
}

function displayReservationManage(reservations) {
    let html = `
        <div class="panel">
            <h2>预约管理</h2>
            <table class="table">
                <thead>
                    <tr>
                        <th>预约ID</th>
                        <th>用户</th>
                        <th>联系方式</th>
                        <th>图书名称</th>
                        <th>当前库存</th>
                        <th>预约日期</th>
                        <th>状态</th>
                        <th>操作</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    if (reservations && reservations.length > 0) {
        reservations.forEach(function(res) {
            let statusText = getReservationStatus(res.status);
            let actionBtn = '';
            
            if (res.status === 0) {
                actionBtn = `<button class="btn btn-sm btn-primary" onclick="notifyUser(${res.reservationId})">通知取书</button>`;
            } else {
                actionBtn = '-';
            }
            
            html += `
                <tr>
                    <td>${res.reservationId}</td>
                    <td>${res.user ? res.user.username : '-'}</td>
                    <td>${res.user ? res.user.phone : '-'}</td>
                    <td>${res.book ? res.book.bookName : '-'}</td>
                    <td>${res.book ? res.book.stock : '-'}</td>
                    <td>${formatDateSafe(res.reservationDate)}</td>
                    <td>${statusText}</td>
                    <td>${actionBtn}</td>
                </tr>
            `;
        });
    } else {
        html += '<tr><td colspan="8" style="text-align:center">暂无预约记录</td></tr>';
    }
    
    html += '</tbody></table></div>';
    document.getElementById('content').innerHTML = html;
}

function notifyUser(reservationId) {
    if (confirm('确定通知用户取书吗？')) {
        $.ajax({
            url: 'reservation/notify',
            type: 'POST',
            data: { reservationId: reservationId },
            success: function(data) {
                if (data.success) {
                    showMessage('success', data.message);
                    showReservationManage();
                } else {
                    showMessage('error', data.message);
                }
            },
            error: function() {
                showMessage('error', '通知失败');
            }
        });
    }
}

function getReservationStatus(status) {
    switch(status) {
        case 0: return '<span style="color: blue;"><strong>等待中</strong></span>';
        case 1: return '<span style="color: green;"><strong>已通知</strong></span>';
        case 2: return '<span style="color: gray;"><strong>已取消</strong></span>';
        case 3: return '<span style="color: green;"><strong>已完成</strong></span>';
        default: return '-';
    }
}

// ========== 新增功能16：查看图书评论 ==========
function showBookReviews(bookId, bookName) {
    $.ajax({
        url: 'review/byBook/' + bookId,
        type: 'GET',
        success: function(data) {
            if (data.success) {
                displayBookReviews(data.data, bookId, bookName, data.averageRating, data.reviewCount);
            } else {
                showMessage('error', data.message);
            }
        },
        error: function() {
            showMessage('error', '查询失败');
        }
    });
}

function displayBookReviews(reviews, bookId, bookName, avgRating, reviewCount) {
    let html = `
        <div class="panel">
            <h2>《${bookName}》的评论</h2>
            <div class="rating-summary">
                <p><strong>平均评分：</strong>${avgRating ? avgRating.toFixed(1) : '0.0'}分 / 5.0分</p>
                <p><strong>评论数量：</strong>${reviewCount}条</p>
            </div>
            <button class="btn btn-secondary" onclick="showBooks()">返回图书列表</button>
            <button class="btn btn-success" onclick="showAddReviewForm(${bookId}, '${bookName}')">我要评论</button>
            <hr>
            <div class="reviews-list">
    `;
    
    if (reviews && reviews.length > 0) {
        reviews.forEach(function(review) {
            let stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
            html += `
                <div class="review-item">
                    <div class="review-header">
                        <strong>${review.user ? review.user.username : '匿名'}</strong>
                        <span class="rating-stars" style="color: #FFD700;">${stars}</span>
                        <span class="review-date">${formatDateSafe(review.reviewDate)}</span>
                    </div>
                    <div class="review-content">
                        <p>${review.reviewContent}</p>
                    </div>
                </div>
                <hr>
            `;
        });
    } else {
        html += '<p style="text-align:center; color: gray;">暂无评论，快来抢沙发吧！</p>';
    }
    
    html += '</div></div>';
    document.getElementById('content').innerHTML = html;
}

// ========== 新增功能：添加评论表单 ==========
function showAddReviewForm(bookId, bookName) {
    const content = document.getElementById('content');
    content.innerHTML = `
        <div class="panel">
            <h2>为《${bookName}》写评论</h2>
            <form id="reviewForm" class="form-horizontal">
                <div class="form-group">
                    <label>评分：</label>
                    <div style="display: inline-block; width: calc(100% - 140px);">
                        <div class="star-rating" id="starRating">
                            <span class="star" data-rating="1">☆</span>
                            <span class="star" data-rating="2">☆</span>
                            <span class="star" data-rating="3">☆</span>
                            <span class="star" data-rating="4">☆</span>
                            <span class="star" data-rating="5">☆</span>
                        </div>
                        <span id="ratingText" style="margin-left: 10px; color: #666;">请选择评分</span>
                    </div>
                </div>
                <div class="form-group">
                    <label>评论内容：</label>
                    <textarea id="reviewContent" rows="6" required placeholder="请写下您的阅读感受..."></textarea>
                </div>
                <div class="form-group">
                    <button type="submit" class="btn btn-primary">提交评论</button>
                    <button type="button" class="btn btn-secondary" onclick="showBookReviews(${bookId}, '${bookName}')">返回</button>
                </div>
            </form>
        </div>
        
        <style>
            .star-rating {
                display: inline-block;
                font-size: 32px;
                cursor: pointer;
            }
            
            .star {
                color: #ddd;
                transition: color 0.2s;
            }
            
            .star:hover,
            .star.active {
                color: #FFD700;
            }
        </style>
    `;
    
    // 评分选择功能
    let selectedRating = 0;
    const stars = document.querySelectorAll('.star');
    const ratingText = document.getElementById('ratingText');
    
    stars.forEach(function(star) {
        star.addEventListener('click', function() {
            selectedRating = parseInt(this.getAttribute('data-rating'));
            updateStars();
            ratingText.textContent = selectedRating + ' 分';
        });
        
        star.addEventListener('mouseenter', function() {
            const rating = parseInt(this.getAttribute('data-rating'));
            stars.forEach(function(s, index) {
                if (index < rating) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
        });
    });
    
    document.getElementById('starRating').addEventListener('mouseleave', function() {
        updateStars();
    });
    
    function updateStars() {
        stars.forEach(function(s, index) {
            if (index < selectedRating) {
                s.classList.add('active');
                s.textContent = '★';
            } else {
                s.classList.remove('active');
                s.textContent = '☆';
            }
        });
    }
    
    // 表单提交
    document.getElementById('reviewForm').onsubmit = function(e) {
        e.preventDefault();
        
        if (selectedRating === 0) {
            showMessage('error', '请选择评分');
            return;
        }
        
        const review = {
            bookId: bookId,
            rating: selectedRating,
            reviewContent: document.getElementById('reviewContent').value
        };
        
        $.ajax({
            url: 'review/add',
            type: 'POST',
            contentType: 'application/json',
            data: JSON.stringify(review),
            success: function(data) {
                if (data.success) {
                    showMessage('success', '评论成功');
                    setTimeout(function() {
                        showBookReviews(bookId, bookName);
                    }, 1000);
                } else {
                    showMessage('error', data.message);
                }
            },
            error: function() {
                showMessage('error', '评论失败，请检查网络连接');
            }
        });
    };
}

// ========== 新增功能17：评论管理（管理员） ==========
function showReviewManage() {
    $.ajax({
        url: 'review/list',
        type: 'GET',
        success: function(data) {
            if (data.success) {
                displayReviewManage(data.data);
            } else {
                showMessage('error', data.message);
            }
        },
        error: function() {
            showMessage('error', '查询失败');
        }
    });
}

function displayReviewManage(reviews) {
    let html = `
        <div class="panel">
            <h2>评论管理</h2>
            <table class="table">
                <thead>
                    <tr>
                        <th>评论ID</th>
                        <th>图书名称</th>
                        <th>用户</th>
                        <th>评分</th>
                        <th>评论内容</th>
                        <th>评论日期</th>
                        <th>状态</th>
                        <th>操作</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    if (reviews && reviews.length > 0) {
        reviews.forEach(function(review) {
            let stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
            let statusText = review.isVisible === 1 ? '<span style="color: green;">显示</span>' : '<span style="color: red;">隐藏</span>';
            let visibilityBtn = review.isVisible === 1 
                ? `<button class="btn btn-sm btn-warning" onclick="updateReviewVisibility(${review.reviewId}, 0)">隐藏</button>`
                : `<button class="btn btn-sm btn-success" onclick="updateReviewVisibility(${review.reviewId}, 1)">显示</button>`;
            
            html += `
                <tr>
                    <td>${review.reviewId}</td>
                    <td>${review.book ? review.book.bookName : '-'}</td>
                    <td>${review.user ? review.user.username : '-'}</td>
                    <td style="color: #FFD700;">${stars}</td>
                    <td>${review.reviewContent.substring(0, 30)}${review.reviewContent.length > 30 ? '...' : ''}</td>
                    <td>${formatDateSafe(review.reviewDate)}</td>
                    <td>${statusText}</td>
                    <td>
                        ${visibilityBtn}
                        <button class="btn btn-sm btn-danger" onclick="deleteReview(${review.reviewId})">删除</button>
                    </td>
                </tr>
            `;
        });
    } else {
        html += '<tr><td colspan="8" style="text-align:center">暂无评论</td></tr>';
    }
    
    html += '</tbody></table></div>';
    document.getElementById('content').innerHTML = html;
}

function updateReviewVisibility(reviewId, isVisible) {
    $.ajax({
        url: 'review/visibility',
        type: 'POST',
        data: {
            reviewId: reviewId,
            isVisible: isVisible
        },
        success: function(data) {
            if (data.success) {
                showMessage('success', data.message);
                showReviewManage();
            } else {
                showMessage('error', data.message);
            }
        },
        error: function() {
            showMessage('error', '操作失败');
        }
    });
}

function deleteReview(reviewId) {
    if (confirm('确定要删除这条评论吗？')) {
        $.ajax({
            url: 'review/delete',
            type: 'POST',
            data: { reviewId: reviewId },
            success: function(data) {
                if (data.success) {
                    showMessage('success', data.message);
                    showReviewManage();
                } else {
                    showMessage('error', data.message);
                }
            },
            error: function() {
                showMessage('error', '删除失败');
            }
        });
    }
}

// ========== 辅助函数 ==========
function showMessage(type, message) {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'message-box ' + type;
    msgDiv.textContent = (type === 'success' ? '✓ ' : '✗ ') + message;
    document.body.appendChild(msgDiv);
    
    setTimeout(function() {
        msgDiv.remove();
    }, 3000);
}

function formatDateSafe(dateInput) {
    if (!dateInput) return '-';
    
    try {
        let date;
        
        if (typeof dateInput === 'string') {
            dateInput = dateInput.replace(' ', 'T');
            date = new Date(dateInput);
        } else if (dateInput instanceof Date) {
            date = dateInput;
        } else if (typeof dateInput === 'number') {
            date = new Date(dateInput);
        } else {
            return '-';
        }
        
        if (isNaN(date.getTime())) {
            return '-';
        }
        
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        
        return `${year}-${month}-${day} ${hours}:${minutes}`;
    } catch (e) {
        console.error('日期格式化错误:', e, dateInput);
        return '-';
    }
}

function formatDate(date) {
    return formatDateSafe(date);
}

// =============================================
// 公告功能JavaScript代码
// 添加到main.js末尾
// =============================================

// ========== 功能：查看系统公告（所有用户） ==========
/**
 * 显示公告列表
 */
function showAnnouncements() {
    $.ajax({
        url: 'announcement/published',
        type: 'GET',
        success: function(data) {
            if (data.success) {
                displayAnnouncements(data.data);
            } else {
                showMessage('error', data.message);
            }
        },
        error: function() {
            showMessage('error', '加载失败');
        }
    });
}

/**
 * 显示公告列表界面
 */
function displayAnnouncements(announcements) {
    let html = `
        <div class="panel">
            <h2>📢 系统公告</h2>
            <div id="announcementList">
    `;
    
    if (announcements && announcements.length > 0) {
        announcements.forEach(function(ann) {
            let topBadge = ann.isTop === 1 ? '<span class="badge-top">置顶</span>' : '';
            let cardClass = ann.isTop === 1 ? 'announcement-card top' : 'announcement-card';
            
            html += `
                <div class="${cardClass}" onclick="showAnnouncementDetail(${ann.announcementId})">
                    <div class="announcement-title">
                        ${topBadge}
                        <span>${ann.title}</span>
                    </div>
                    <div class="announcement-meta">
                        发布时间：${formatDateSafe(ann.publishTime)} | 
                        发布者：${ann.publisher ? ann.publisher.username : '系统'} | 
                        查看次数：${ann.viewCount}
                    </div>
                    <div class="announcement-content">
                        ${ann.content}
                    </div>
                </div>
            `;
        });
    } else {
        html += '<p style="text-align:center; color: gray; padding: 40px;">暂无公告</p>';
    }
    
    html += `
            </div>
        </div>
    `;
    
    document.getElementById('content').innerHTML = html;
}

/**
 * 显示公告详情
 */
function showAnnouncementDetail(announcementId) {
    $.ajax({
        url: 'announcement/' + announcementId,
        type: 'GET',
        success: function(data) {
            if (data.success) {
                displayAnnouncementDetail(data.data);
            } else {
                showMessage('error', data.message);
            }
        },
        error: function() {
            showMessage('error', '加载失败');
        }
    });
}

/**
 * 显示公告详情界面
 */
function displayAnnouncementDetail(announcement) {
    let html = `
        <div class="panel">
            <h2>${announcement.title}</h2>
            <div style="color: #999; font-size: 14px; margin-bottom: 20px; border-bottom: 1px solid #eee; padding-bottom: 10px;">
                发布者：${announcement.publisher ? announcement.publisher.username : '系统'} | 
                发布时间：${formatDateSafe(announcement.publishTime)} | 
                查看次数：${announcement.viewCount}
            </div>
            <div style="line-height: 1.8; color: #333; white-space: pre-wrap;">
                ${announcement.content}
            </div>
            <div style="margin-top: 30px;">
                <button class="btn btn-secondary" onclick="showAnnouncements()">返回公告列表</button>
            </div>
        </div>
    `;
    
    document.getElementById('content').innerHTML = html;
}

// ========== 功能：公告管理（管理员） ==========
/**
 * 显示公告管理页面
 */
function showAnnouncementManage() {
    $.ajax({
        url: 'announcement/list',
        type: 'GET',
        success: function(data) {
            if (data.success) {
                displayAnnouncementManage(data.data);
            } else {
                showMessage('error', data.message);
            }
        },
        error: function() {
            showMessage('error', '加载失败');
        }
    });
}

/**
 * 显示公告管理界面
 */
function displayAnnouncementManage(announcements) {
    let html = `
        <div class="panel">
            <h2>公告管理</h2>
            <button class="btn btn-primary" onclick="showAddAnnouncementForm()">+ 发布新公告</button>
            <table class="table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>标题</th>
                        <th>发布者</th>
                        <th>发布时间</th>
                        <th>查看次数</th>
                        <th>状态</th>
                        <th>置顶</th>
                        <th>操作</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    if (announcements && announcements.length > 0) {
        announcements.forEach(function(ann) {
            let statusText = ann.status === 1 ? '<span style="color: green;">已发布</span>' : '<span style="color: gray;">草稿</span>';
            let topText = ann.isTop === 1 ? '<span style="color: red;">是</span>' : '否';
            let topBtn = ann.isTop === 1 
                ? `<button class="btn btn-sm btn-secondary" onclick="updateAnnouncementTop(${ann.announcementId}, 0)">取消置顶</button>`
                : `<button class="btn btn-sm btn-warning" onclick="updateAnnouncementTop(${ann.announcementId}, 1)">置顶</button>`;
            
            html += `
                <tr>
                    <td>${ann.announcementId}</td>
                    <td>${ann.title}</td>
                    <td>${ann.publisher ? ann.publisher.username : '-'}</td>
                    <td>${formatDateSafe(ann.publishTime)}</td>
                    <td>${ann.viewCount}</td>
                    <td>${statusText}</td>
                    <td>${topText}</td>
                    <td>
                        <button class="btn btn-sm btn-primary" onclick="showEditAnnouncementForm(${ann.announcementId})">编辑</button>
                        ${topBtn}
                        <button class="btn btn-sm btn-danger" onclick="deleteAnnouncement(${ann.announcementId})">删除</button>
                    </td>
                </tr>
            `;
        });
    } else {
        html += '<tr><td colspan="8" style="text-align:center">暂无公告</td></tr>';
    }
    
    html += `
                </tbody>
            </table>
        </div>
    `;
    
    document.getElementById('content').innerHTML = html;
}

/**
 * 显示添加公告表单
 */
function showAddAnnouncementForm() {
    const html = `
        <div class="panel">
            <h2>发布新公告</h2>
            <form id="announcementForm" class="form-horizontal">
                <div class="form-group">
                    <label>公告标题：</label>
                    <input type="text" id="annTitle" class="form-control" placeholder="请输入公告标题" required>
                </div>
                <div class="form-group">
                    <label>公告内容：</label>
                    <textarea id="annContent" class="form-control" rows="10" placeholder="请输入公告内容" required></textarea>
                </div>
                <div class="form-group">
                    <label>状态：</label>
                    <select id="annStatus" class="form-control">
                        <option value="1">立即发布</option>
                        <option value="0">保存为草稿</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>是否置顶：</label>
                    <select id="annIsTop" class="form-control">
                        <option value="0">否</option>
                        <option value="1">是</option>
                    </select>
                </div>
                <div class="form-group">
                    <button type="submit" class="btn btn-primary">发布公告</button>
                    <button type="button" class="btn btn-secondary" onclick="showAnnouncementManage()">取消</button>
                </div>
            </form>
        </div>
        
        <style>
            .form-control {
                width: calc(100% - 140px);
                padding: 8px;
                border: 1px solid #ddd;
                border-radius: 4px;
                font-family: inherit;
                font-size: 14px;
            }
            
            .form-control:focus {
                outline: none;
                border-color: #007bff;
                box-shadow: 0 0 0 0.2rem rgba(0,123,255,.25);
            }
        </style>
    `;
    
    document.getElementById('content').innerHTML = html;
    
    document.getElementById('announcementForm').onsubmit = function(e) {
        e.preventDefault();
        addAnnouncement();
    };
}

/**
 * 添加公告
 */
function addAnnouncement() {
    const announcement = {
        title: document.getElementById('annTitle').value,
        content: document.getElementById('annContent').value,
        status: parseInt(document.getElementById('annStatus').value),
        isTop: parseInt(document.getElementById('annIsTop').value)
    };
    
    $.ajax({
        url: 'announcement/add',
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(announcement),
        success: function(data) {
            if (data.success) {
                showMessage('success', data.message);
                setTimeout(function() {
                    showAnnouncementManage();
                }, 1000);
            } else {
                showMessage('error', data.message);
            }
        },
        error: function() {
            showMessage('error', '发布失败');
        }
    });
}

/**
 * 显示编辑公告表单
 */
function showEditAnnouncementForm(announcementId) {
    $.ajax({
        url: 'announcement/' + announcementId,
        type: 'GET',
        success: function(data) {
            if (data.success) {
                displayEditAnnouncementForm(data.data);
            } else {
                showMessage('error', data.message);
            }
        },
        error: function() {
            showMessage('error', '加载失败');
        }
    });
}

/**
 * 显示编辑公告界面
 */
function displayEditAnnouncementForm(announcement) {
    const html = `
        <div class="panel">
            <h2>编辑公告</h2>
            <form id="editAnnouncementForm" class="form-horizontal">
                <input type="hidden" id="editAnnId" value="${announcement.announcementId}">
                <div class="form-group">
                    <label>公告标题：</label>
                    <input type="text" id="editAnnTitle" class="form-control" value="${announcement.title}" required>
                </div>
                <div class="form-group">
                    <label>公告内容：</label>
                    <textarea id="editAnnContent" class="form-control" rows="10" required>${announcement.content}</textarea>
                </div>
                <div class="form-group">
                    <label>状态：</label>
                    <select id="editAnnStatus" class="form-control">
                        <option value="1" ${announcement.status === 1 ? 'selected' : ''}>已发布</option>
                        <option value="0" ${announcement.status === 0 ? 'selected' : ''}>草稿</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>是否置顶：</label>
                    <select id="editAnnIsTop" class="form-control">
                        <option value="0" ${announcement.isTop === 0 ? 'selected' : ''}>否</option>
                        <option value="1" ${announcement.isTop === 1 ? 'selected' : ''}>是</option>
                    </select>
                </div>
                <div class="form-group">
                    <button type="submit" class="btn btn-primary">保存修改</button>
                    <button type="button" class="btn btn-secondary" onclick="showAnnouncementManage()">取消</button>
                </div>
            </form>
        </div>
        
        <style>
            .form-control {
                width: calc(100% - 140px);
                padding: 8px;
                border: 1px solid #ddd;
                border-radius: 4px;
                font-family: inherit;
                font-size: 14px;
            }
            
            .form-control:focus {
                outline: none;
                border-color: #007bff;
                box-shadow: 0 0 0 0.2rem rgba(0,123,255,.25);
            }
        </style>
    `;
    
    document.getElementById('content').innerHTML = html;
    
    document.getElementById('editAnnouncementForm').onsubmit = function(e) {
        e.preventDefault();
        updateAnnouncement();
    };
}

/**
 * 更新公告
 */
function updateAnnouncement() {
    const announcement = {
        announcementId: parseInt(document.getElementById('editAnnId').value),
        title: document.getElementById('editAnnTitle').value,
        content: document.getElementById('editAnnContent').value,
        status: parseInt(document.getElementById('editAnnStatus').value),
        isTop: parseInt(document.getElementById('editAnnIsTop').value)
    };
    
    $.ajax({
        url: 'announcement/update',
        type: 'POST',
        contentType: 'application/json',
        data: JSON.stringify(announcement),
        success: function(data) {
            if (data.success) {
                showMessage('success', data.message);
                setTimeout(function() {
                    showAnnouncementManage();
                }, 1000);
            } else {
                showMessage('error', data.message);
            }
        },
        error: function() {
            showMessage('error', '更新失败');
        }
    });
}

/**
 * 更新置顶状态
 */
function updateAnnouncementTop(announcementId, isTop) {
    $.ajax({
        url: 'announcement/top',
        type: 'POST',
        data: {
            announcementId: announcementId,
            isTop: isTop
        },
        success: function(data) {
            if (data.success) {
                showMessage('success', data.message);
                showAnnouncementManage();
            } else {
                showMessage('error', data.message);
            }
        },
        error: function() {
            showMessage('error', '操作失败');
        }
    });
}

/**
 * 删除公告
 */
function deleteAnnouncement(announcementId) {
    if (confirm('确定要删除这条公告吗？')) {
        $.ajax({
            url: 'announcement/delete',
            type: 'POST',
            data: { announcementId: announcementId },
            success: function(data) {
                if (data.success) {
                    showMessage('success', data.message);
                    showAnnouncementManage();
                } else {
                    showMessage('error', data.message);
                }
            },
            error: function() {
                showMessage('error', '删除失败');
            }
        });
    }
}