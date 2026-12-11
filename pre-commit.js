/* eslint-disable array-callback-return */
const fs = require('fs');
const path = require('path');
const childProcess = require('child_process');

/**
 * __dirname 当前文件夹路径
 * __filename 当前文件路径
 */

// 提交记录
// PS: 如果是新项目第一次提交，可以 HEAD~3 换成 HEAD~1
const commitStages = childProcess.execSync('git diff --name-status HEAD~3', {
  encoding: 'utf8',
});

/**
 * @description 获取类型清单
 * @param {*} arr
 * @param {*} type M:修改，D：删除 A：新增
 * @returns
 */
const getArrList = (str, type) => {
  const arr = str.split('\n');
  return arr.filter((item) => {
    const regex = new RegExp(`[${type}].*`);
    if (regex.test(item)) {
      return item !== undefined;
    }
  });
};

// 格式化--移除 M   [fileName].[fileType]之间的空格
const formatList = (arr) => {
  return arr.map((item) => {
    return item.replace(/M\t/, '').replace(/A\t/, '');
  });
};

/**
 * @returns 获取commit files
 * PS:不过滤删除的文件
 */
function commitFiles() {
  const typeList = ['M', 'A'];
  let fileList = [];
  typeList.forEach((type) => {
    let arr = getArrList(commitStages, type);
    arr = formatList(arr, type);

    // 提交文件list
    fileList = fileList.concat(arr);
  });

  return fileList;
}

// 敏感关键字扫描
function scaner(fileList = [], words = []) {
  // 当前文件--已取消git跟踪
  const currentPath = __filename;
  // 文件扫描
  for (const fileName of fileList) {
    const __path = path.join(__dirname, fileName);
    if (__path !== currentPath) {
      const codes = fs.readFileSync(__path, { encoding: 'utf-8' });
      /**
       * 扫描代码：是否有关键字
       */
      let flag = false; // 是否有关键字
      for (const code of words.filter((str) => str)) {
        flag = codes.includes(code);

        if (flag) {
          console.log(`${fileName} 检测到敏感代码 ${code}`);
          break;
        }
      }
      if (flag) {
        // 退出进程
        process.exit(1);
      }
    }
  }
  console.info('无敏感字段，可以提交');
}

// 敏感关键字
const censetiveWords = ['bytedance', 'byted'];
scaner(commitFiles(), censetiveWords);
