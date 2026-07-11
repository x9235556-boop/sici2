// CloudBase 初始化

const app = cloudbase.init({

    env: "poetry-world-d3gt6u7wo1fb98578"

});


const db = app.database();


// 暴露给其他JS使用

window.cloudDB = db;