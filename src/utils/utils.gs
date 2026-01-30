/** 通用：写整块数据到某个 sheet */
function writeRows(sheetName, rows, clearOld) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    // 如果表不存在，自动创建一个，防止报错
    sheet = ss.insertSheet(sheetName);
    // 补上表头
    sheet.appendRow(['Date', 'Campaign', 'Impressions', 'Clicks', 'Spend']);
  }

  if (clearOld) {
    // 修正：只清除数据内容，保留第一行表头，这样更稳
    if (sheet.getLastRow() > 1) {
      sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).clearContent();
    }
  }

  if (rows && rows.length > 0) {
    // 批量写入，速度快
    sheet.getRange(2, 1, rows.length, rows[0].length).setValues(rows);
  }
}

/** 通用 GET 请求 */
function httpGet(url, headers) {
  var options = {
    method: 'get',
    headers: headers || {},
    muteHttpExceptions: true
  };

  var res = UrlFetchApp.fetch(url, options);
  if (res.getResponseCode() !== 200) {
    Logger.log('GET Error (' + res.getResponseCode() + '): ' + res.getContentText());
    return null;
  }
  return JSON.parse(res.getContentText());
}

/** 
 * 通用 POST 请求 
 * isJson: true (传JSON), false (传表单数据，用于换Token)
 */
function httpPost(url, payload, headers, isJson) {
  var options = {
    method: 'post',
    payload: isJson ? JSON.stringify(payload) : payload,
    headers: headers || {},
    muteHttpExceptions: true
  };
  
  if (isJson) {
    options.contentType = 'application/json';
  }

  var res = UrlFetchApp.fetch(url, options);
  if (res.getResponseCode() !== 200) {
    Logger.log('POST Error (' + res.getResponseCode() + '): ' + res.getContentText());
    // 打印详细错误方便调试
    throw new Error('API Error: ' + res.getContentText());
  }
  return JSON.parse(res.getContentText());
}

/**
 * 通用 DELETE 请求
 */
function httpDelete(url, headers) {
  var options = {
    method: 'delete',
    headers: headers || {},
    muteHttpExceptions: true
  };

  var res = UrlFetchApp.fetch(url, options);
  if (res.getResponseCode() !== 200 && res.getResponseCode() !== 204) {
    Logger.log('DELETE Error (' + res.getResponseCode() + '): ' + res.getContentText());
    throw new Error('API Error: ' + res.getContentText());
  }
  return res.getResponseCode() === 204 ? null : JSON.parse(res.getContentText());
}

/**
 * 将对象转换为查询字符串
 * { a: 1, b: 'hello' } => 'a=1&b=hello'
 */
function toQueryString(obj) {
  return Object.keys(obj)
    .map(key => encodeURIComponent(key) + '=' + encodeURIComponent(obj[key]))
    .join('&');
}

/**
 * 获取指定时区的昨天日期（多种格式）
 */
function getYesterday(timezone) {
  var date = new Date();
  date.setDate(date.getDate() - 1);
  
  return {
    date: date,
    yyyy_mm_dd: Utilities.formatDate(date, timezone || 'GMT', 'yyyy-MM-dd'),
    yyyymmdd: Utilities.formatDate(date, timezone || 'GMT', 'yyyyMMdd'),
    iso: Utilities.formatDate(date, timezone || 'GMT', "yyyy-MM-dd'T'HH:mm:ss'Z'")
  };
}

/**
 * Upsert rows to sheet by unique key
 * key format: 'col1|col2|col3'
 */
function upsertRows(sheet, rows, keyColIndex) {
  if (!rows || rows.length === 0) return;
  
  var allData = sheet.getDataRange().getValues();
  var headerRow = allData[0];
  var dataMap = {};
  
  // 构建现有数据的key map
  for (var i = 1; i < allData.length; i++) {
    var key = allData[i][keyColIndex];
    dataMap[key] = i;
  }
  
  // 更新或新增
  for (var i = 0; i < rows.length; i++) {
    var key = rows[i][keyColIndex];
    if (dataMap[key]) {
      // 更新现有行
      sheet.getRange(dataMap[key] + 1, 1, 1, rows[i].length).setValues([rows[i]]);
    } else {
      // 添加新行
      sheet.appendRow(rows[i]);
    }
  }
}