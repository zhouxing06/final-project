-- 创建数据库
CREATE DATABASE IF NOT EXISTS book_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE book_management;

-- 角色表
CREATE TABLE IF NOT EXISTS tb_role (
    role_id INT PRIMARY KEY AUTO_INCREMENT COMMENT '角色ID',
    role_name VARCHAR(50) NOT NULL COMMENT '角色名称',
    description VARCHAR(200) COMMENT '角色描述'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='角色表';

-- 用户表
CREATE TABLE IF NOT EXISTS tb_user (
    user_id INT PRIMARY KEY AUTO_INCREMENT COMMENT '用户ID',
    username VARCHAR(50) NOT NULL UNIQUE COMMENT '用户名',
    password VARCHAR(100) NOT NULL COMMENT '密码',
    email VARCHAR(100) COMMENT '邮箱',
    phone VARCHAR(20) COMMENT '手机号',
    role_id INT NOT NULL DEFAULT 2 COMMENT '角色ID',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    FOREIGN KEY (role_id) REFERENCES tb_role(role_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';

-- 图书分类表
CREATE TABLE IF NOT EXISTS tb_category (
    category_id INT PRIMARY KEY AUTO_INCREMENT COMMENT '分类ID',
    category_name VARCHAR(50) NOT NULL COMMENT '分类名称',
    description VARCHAR(200) COMMENT '分类描述'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='图书分类表';

-- 图书表
CREATE TABLE IF NOT EXISTS tb_book (
    book_id INT PRIMARY KEY AUTO_INCREMENT COMMENT '图书ID',
    book_name VARCHAR(100) NOT NULL COMMENT '书名',
    author VARCHAR(50) COMMENT '作者',
    publisher VARCHAR(100) COMMENT '出版社',
    isbn VARCHAR(50) COMMENT 'ISBN',
    category_id INT COMMENT '分类ID',
    price DECIMAL(10, 2) COMMENT '价格',
    stock INT DEFAULT 0 COMMENT '库存',
    description TEXT COMMENT '图书描述',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    FOREIGN KEY (category_id) REFERENCES tb_category(category_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='图书表';

-- 借阅记录表
CREATE TABLE IF NOT EXISTS tb_borrow_record (
    record_id INT PRIMARY KEY AUTO_INCREMENT COMMENT '记录ID',
    user_id INT NOT NULL COMMENT '用户ID',
    book_id INT NOT NULL COMMENT '图书ID',
    borrow_date DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '借阅日期',
    return_date DATETIME NOT NULL COMMENT '应还日期',
    actual_return_date DATETIME COMMENT '实际归还日期',
    status INT DEFAULT 0 COMMENT '状态：0-借阅中 1-已归还 2-逾期',
    FOREIGN KEY (user_id) REFERENCES tb_user(user_id),
    FOREIGN KEY (book_id) REFERENCES tb_book(book_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='借阅记录表';

-- 插入初始角色数据
INSERT INTO tb_role (role_name, description) VALUES 
('管理员', '系统管理员，拥有所有权限'),
('普通用户', '普通用户，可以借阅和归还图书');

-- 插入初始用户数据（密码：123456）
INSERT INTO tb_user (username, password, email, phone, role_id) VALUES 
('admin', '123456', 'admin@example.com', '13587668912', 1),
('cy1', '123456', 'cy@example.com', '13587668911', 2)

-- 插入图书分类数据
INSERT INTO tb_category (category_name, description) VALUES 
('计算机', '计算机相关书籍'),
('文学', '文学作品'),
('历史', '历史类书籍'),
('科学', '科学技术类'),
('经济', '经济管理类');

-- 插入图书数据
INSERT INTO tb_book (book_name, author, publisher, isbn, category_id, price, stock, description) VALUES 
('Java编程思想', 'Bruce Eckel', '机械工业出版社', '9787111213826', 1, 108.00, 10, 'Java经典著作'),
('算法导论', 'Thomas H.Cormen', '机械工业出版社', '9787111407010', 1, 128.00, 8, '算法经典教材'),
('三体', '刘慈欣', '重庆出版社', '9787536692930', 2, 23.00, 15, '科幻小说三部曲'),
('活着', '余华', '作家出版社', '9787506365437', 2, 20.00, 12, '当代文学经典'),
('中国近代史', '蒋廷黻', '岳麓书社', '9787807614258', 3, 18.00, 10, '中国近代史入门读物'),
('人类简史', '尤瓦尔·赫拉利', '中信出版社', '9787508647357', 3, 68.00, 20, '人类发展史'),
('时间简史', '史蒂芬·霍金', '湖南科学技术出版社', '9787535476999', 4, 45.00, 8, '宇宙物理学科普'),
('经济学原理', '曼昆', '北京大学出版社', '9787301084571', 5, 88.00, 15, '经济学经典教材');
-- ========================================
-- 图书管理系统 - 完整图书数据
-- 包含48本图书（原8本 + 新增40本）
-- ========================================

-- 新增40本图书
-- 分类：1-计算机, 2-文学, 3-历史, 4-科学, 5-经济管理

-- 计算机类 (10本)
INSERT INTO tb_book (book_name, author, publisher, isbn, category_id, price, stock, description) VALUES 
('深入理解计算机系统', 'Randal E.Bryant', '机械工业出版社', '9787111544937', 1, 139.00, 12, '计算机系统经典教材'),
('Python编程：从入门到实践', 'Eric Matthes', '人民邮电出版社', '9787115428028', 1, 89.00, 18, 'Python入门经典'),
('设计模式', 'Erich Gamma', '机械工业出版社', '9787111211891', 1, 79.00, 10, '面向对象设计经典'),
('MySQL必知必会', 'Ben Forta', '人民邮电出版社', '9787115386922', 1, 49.00, 15, '数据库入门教程'),
('Spring实战', 'Craig Walls', '人民邮电出版社', '9787115472892', 1, 99.00, 8, 'Spring框架实战指南'),
('Vue.js实战', '梁灏', '清华大学出版社', '9787302486091', 1, 79.00, 12, '前端框架实战'),
('Linux命令行与shell脚本编程', 'Richard Blum', '人民邮电出版社', '9787115408082', 1, 98.00, 10, 'Linux系统管理'),
('代码整洁之道', 'Robert C.Martin', '人民邮电出版社', '9787115216878', 1, 59.00, 14, '代码质量提升指南'),
('Head First Java', 'Kathy Sierra', '中国电力出版社', '9787508344232', 1, 79.00, 11, 'Java入门趣味教程'),
('重构：改善既有代码的设计', 'Martin Fowler', '人民邮电出版社', '9787115508645', 1, 128.00, 9, '代码重构经典');

-- 文学类 (12本)
INSERT INTO tb_book (book_name, author, publisher, isbn, category_id, price, stock, description) VALUES 
('平凡的世界', '路遥', '人民文学出版社', '9787020108695', 2, 99.00, 20, '茅盾文学奖作品'),
('围城', '钱钟书', '人民文学出版社', '9787020024759', 2, 39.00, 15, '现代讽刺小说经典'),
('百年孤独', '加西亚·马尔克斯', '南海出版公司', '9787544253994', 2, 39.50, 18, '魔幻现实主义代表作'),
('挪威的森林', '村上春树', '上海译文出版社', '9787532754465', 2, 39.00, 16, '日本文学经典'),
('红楼梦', '曹雪芹', '人民文学出版社', '9787020002207', 2, 99.50, 10, '中国古典四大名著之一'),
('西游记', '吴承恩', '人民文学出版社', '9787020008735', 2, 59.00, 12, '中国古典神魔小说'),
('追风筝的人', '卡勒德·胡赛尼', '上海人民出版社', '9787208061644', 2, 29.00, 14, '阿富汗历史与人性'),
('1984', '乔治·奥威尔', '北京十月文艺出版社', '9787530214749', 2, 32.00, 13, '反乌托邦小说经典'),
('霍乱时期的爱情', '加西亚·马尔克斯', '南海出版公司', '9787544291170', 2, 42.00, 11, '诺贝尔文学奖作品'),
('月亮与六便士', '毛姆', '浙江文艺出版社', '9787533941765', 2, 35.00, 15, '理想与现实的冲突'),
('解忧杂货店', '东野圭吾', '南海出版公司', '9787544270878', 2, 39.50, 17, '日本治愈系小说'),
('人间失格', '太宰治', '作家出版社', '9787506384629', 2, 32.00, 14, '日本私小说代表作');

-- 历史类 (8本)
INSERT INTO tb_book (book_name, author, publisher, isbn, category_id, price, stock, description) VALUES 
('明朝那些事儿', '当年明月', '浙江人民出版社', '9787213037542', 3, 168.00, 15, '明朝历史通俗读物'),
('全球通史', '斯塔夫里阿诺斯', '北京大学出版社', '9787301148495', 3, 128.00, 10, '世界历史经典教材'),
('万历十五年', '黄仁宇', '生活·读书·新知三联书店', '9787108009821', 3, 28.00, 12, '大历史观代表作'),
('史记', '司马迁', '中华书局', '9787101003048', 3, 298.00, 8, '中国历史文学双绝'),
('罗马人的故事', '盐野七生', '中信出版社', '9787508610405', 3, 458.00, 6, '罗马帝国兴衰史'),
('枪炮、病菌与钢铁', '贾雷德·戴蒙德', '上海译文出版社', '9787532749133', 3, 55.00, 11, '人类社会发展史'),
('资治通鉴', '司马光', '中华书局', '9787101003154', 3, 498.00, 5, '中国编年史经典'),
('世界文明史', '威尔·杜兰特', '东方出版社', '9787506073660', 3, 980.00, 4, '世界文明百科全书');

-- 科学类 (6本)
INSERT INTO tb_book (book_name, author, publisher, isbn, category_id, price, stock, description) VALUES 
('自私的基因', '理查德·道金斯', '中信出版社', '9787508663258', 4, 68.00, 12, '进化论经典著作'),
('万物简史', '比尔·布莱森', '接力出版社', '9787544809870', 4, 49.80, 14, '科学史科普读物'),
('物种起源', '达尔文', '译林出版社', '9787544764201', 4, 48.00, 9, '生物进化论奠基之作'),
('宇宙的琴弦', '布赖恩·格林', '湖南科学技术出版社', '9787535738752', 4, 58.00, 10, '弦理论科普'),
('量子物理史话', '曹天元', '辽宁教育出版社', '9787538286847', 4, 45.00, 11, '量子力学科普'),
('上帝掷骰子吗', '曹天元', '北京联合出版公司', '9787550244535', 4, 55.00, 13, '量子力学发展史');

-- 经济管理类 (4本)
INSERT INTO tb_book (book_name, author, publisher, isbn, category_id, price, stock, description) VALUES 
('国富论', '亚当·斯密', '商务印书馆', '9787100018357', 5, 68.00, 10, '经济学鼻祖之作'),
('金字塔原理', '芭芭拉·明托', '南海出版公司', '9787544243469', 5, 49.00, 15, '思维表达经典'),
('影响力', '罗伯特·西奥迪尼', '中国人民大学出版社', '9787300188683', 5, 69.00, 12, '社会心理学经典'),
('从0到1', '彼得·蒂尔', '中信出版社', '9787508643632', 5, 45.00, 14, '创业创新指南');

-- 执行完成提示
SELECT '图书数据插入完成！共48本图书。' AS message;
-- 插入借阅记录示例数据
INSERT INTO tb_borrow_record (user_id, book_id, borrow_date, return_date, actual_return_date, status) VALUES 
(2, 1, '2025-11-01 10:00:00', '2025-12-01 10:00:00', '2025-11-25 14:30:00', 1),
(2, 3, '2025-12-01 09:00:00', '2025-12-31 09:00:00', NULL, 0)

-- =============================================
-- 图书管理系统 - 数据库扩展脚本
-- 新增4张表，从5张表扩展到9张表
-- 支持7个新功能的完整实现
-- =============================================

USE book_management_system;

-- =============================================
-- 表6：tb_book_inventory（图书入库记录表）
-- 功能：图书入库管理、入库记录查询
-- =============================================
DROP TABLE IF EXISTS tb_book_inventory;
CREATE TABLE tb_book_inventory (
    inventory_id INT PRIMARY KEY AUTO_INCREMENT COMMENT '入库记录ID',
    book_id INT NOT NULL COMMENT '图书ID',
    quantity INT NOT NULL COMMENT '入库数量',
    supplier VARCHAR(100) COMMENT '供应商名称',
    purchase_price DECIMAL(10,2) COMMENT '采购单价',
    total_price DECIMAL(10,2) COMMENT '总价',
    inventory_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '入库日期',
    operator_id INT COMMENT '操作员ID（管理员）',
    remark VARCHAR(200) COMMENT '备注',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    FOREIGN KEY (book_id) REFERENCES tb_book(book_id) ON DELETE CASCADE,
    FOREIGN KEY (operator_id) REFERENCES tb_user(user_id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='图书入库记录表';

-- =============================================
-- 表7：tb_reservation（图书预约表）
-- 功能：图书预约、我的预约记录、预约管理
-- =============================================
DROP TABLE IF EXISTS tb_reservation;
CREATE TABLE tb_reservation (
    reservation_id INT PRIMARY KEY AUTO_INCREMENT COMMENT '预约ID',
    book_id INT NOT NULL COMMENT '图书ID',
    user_id INT NOT NULL COMMENT '用户ID',
    reservation_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '预约日期',
    status TINYINT DEFAULT 0 COMMENT '状态(0-等待中/1-已通知/2-已取消/3-已完成)',
    notify_date DATETIME COMMENT '通知日期',
    expire_date DATETIME COMMENT '失效日期（通知后3天）',
    cancel_reason VARCHAR(200) COMMENT '取消原因',
    remark VARCHAR(200) COMMENT '备注',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    FOREIGN KEY (book_id) REFERENCES tb_book(book_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES tb_user(user_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='图书预约表';

-- =============================================
-- 表8：tb_book_review（图书评论表）
-- 功能：查看图书评论、评论管理
-- =============================================
DROP TABLE IF EXISTS tb_book_review;
CREATE TABLE tb_book_review (
    review_id INT PRIMARY KEY AUTO_INCREMENT COMMENT '评论ID',
    book_id INT NOT NULL COMMENT '图书ID',
    user_id INT NOT NULL COMMENT '用户ID',
    rating INT NOT NULL COMMENT '评分(1-5星)',
    review_content TEXT COMMENT '评论内容',
    review_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '评论日期',
    is_visible TINYINT DEFAULT 1 COMMENT '是否显示(0-隐藏/1-显示)',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    FOREIGN KEY (book_id) REFERENCES tb_book(book_id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES tb_user(user_id) ON DELETE CASCADE,
    UNIQUE KEY uk_user_book (user_id, book_id) COMMENT '一个用户对一本书只能评论一次'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='图书评论表';

-- =============================================
-- 表9：tb_announcement（公告通知表）
-- 功能：查看公告列表、公告管理（管理员发布公告）
-- =============================================
DROP TABLE IF EXISTS tb_announcement;
CREATE TABLE tb_announcement (
    announcement_id INT PRIMARY KEY AUTO_INCREMENT COMMENT '公告ID',
    title VARCHAR(200) NOT NULL COMMENT '标题',
    content TEXT NOT NULL COMMENT '内容',
    publisher_id INT NOT NULL COMMENT '发布者ID（管理员）',
    publish_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '发布日期',
    is_top TINYINT DEFAULT 0 COMMENT '是否置顶(0-否/1-是)',
    status TINYINT DEFAULT 1 COMMENT '状态(0-草稿/1-已发布/2-已下架)',
    view_count INT DEFAULT 0 COMMENT '查看次数',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    FOREIGN KEY (publisher_id) REFERENCES tb_user(user_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='公告通知表';

-- =============================================
-- 插入测试数据
-- =============================================

-- 1. 插入入库记录测试数据
INSERT INTO tb_book_inventory (book_id, quantity, supplier, purchase_price, total_price, inventory_date, operator_id, remark) VALUES
(1, 10, '人民邮电出版社', 45.00, 450.00, '2024-01-15 10:00:00', 1, '首次入库'),
(2, 15, '清华大学出版社', 38.00, 570.00, '2024-02-20 14:30:00', 1, '补充库存'),
(3, 20, '机械工业出版社', 42.00, 840.00, '2024-03-10 09:00:00', 1, '新书入库');

-- 2. 插入预约记录测试数据
INSERT INTO tb_reservation (book_id, user_id, reservation_date, status, remark) VALUES
(1, 2, '2024-12-20 10:30:00', 0, '等待图书归还'),
(2, 3, '2024-12-22 15:00:00', 1, '已通知取书');

-- 3. 插入图书评论测试数据
INSERT INTO tb_book_review (book_id, user_id, rating, review_content, review_date, is_visible) VALUES
(1, 2, 5, '这本书非常实用，讲解清晰，适合初学者！', '2024-12-15 16:30:00', 1),
(2, 3, 4, '内容丰富，但有些章节偏难，需要反复阅读。', '2024-12-18 10:00:00', 1),
(3, 2, 5, '经典之作，值得一读再读！', '2024-12-20 14:20:00', 1);

-- 4. 插入公告测试数据
INSERT INTO tb_announcement (title, content, publisher_id, publish_date, is_top, status, view_count) VALUES
('图书馆春节闭馆通知', '尊敬的读者：\n根据学校安排，图书馆将于2025年1月25日至2月8日闭馆，期间暂停借还书服务。请大家提前做好借阅安排。\n图书馆\n2025年1月1日', 1, '2025-01-01 09:00:00', 1, 1, 156),
('新书上架通知', '本月新增计算机类图书50册，欢迎广大读者前来借阅！', 1, '2025-01-05 10:00:00', 0, 1, 89),
('图书馆系统升级维护通知', '本系统将于1月10日晚上22:00-24:00进行维护升级，期间无法访问，请谅解。', 1, '2025-01-08 15:00:00', 1, 1, 234);

-- =============================================
-- 查询验证
-- =============================================

-- 查看所有表
SHOW TABLES;

-- 查看入库记录
SELECT i.*, b.book_name, u.username as operator_name
FROM tb_book_inventory i
LEFT JOIN tb_book b ON i.book_id = b.book_id
LEFT JOIN tb_user u ON i.operator_id = u.user_id
ORDER BY i.inventory_date DESC;

-- 查看预约记录
SELECT r.*, b.book_name, u.username
FROM tb_reservation r
LEFT JOIN tb_book b ON r.book_id = b.book_id
LEFT JOIN tb_user u ON r.user_id = u.user_id
ORDER BY r.reservation_date DESC;

-- 查看图书评论
SELECT rv.*, b.book_name, u.username
FROM tb_book_review rv
LEFT JOIN tb_book b ON rv.book_id = b.book_id
LEFT JOIN tb_user u ON rv.user_id = u.user_id
WHERE rv.is_visible = 1
ORDER BY rv.review_date DESC;

-- 查看公告列表
SELECT * FROM tb_announcement
WHERE status = 1
ORDER BY is_top DESC, publish_date DESC;