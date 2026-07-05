const SPREADSHEET_ID = "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX";

const getClubData = (sheet) => {
  const metaHeaders = ["name", "yomi", "category", "id", "instagram", "description"];
  const metaAdress = ["B4", "B8", "B11", "B16", "B21", "B25"];

  const scheudleHeaders = [
    "date",
    "summary",
    "meetingTime",
    "meetingPlace",
    "activityPlace",
    "notes",
  ];

  const lastRowSheet = Math.max(30, sheet.getLastRow());
  const rangeList = sheet.getRangeList([`B30:G${lastRowSheet}`, ...metaAdress]);
  const [scheduleRange, ...metaRanges] = rangeList.getRanges();

  //
  // メタデータ関連
  //

  const metaData = {};

  metaRanges.forEach((range, index) => {
    const header = metaHeaders[index];
    metaData[header] = range.getValue();
  });

  // デフォルト値の書き換え
  if (String(metaData.id).trim() === "") metaData.id = metaData.name;
  if (String(metaData.instagram).trim() === "") metaData.instagram = undefined;

  //
  // 予定一覧関連
  //

  const schedules = [];

  const scheduleValues = scheduleRange.getValues();
  scheduleValues.forEach((scheduleArr) => {
    const scheduleObj = {};
    let isNull = true;

    scheduleArr.forEach((field, index) => {
      if (String(field).trim() === "") return;
      isNull = false;

      const header = scheudleHeaders[index];
      scheduleObj[header] = field;
    });

    if (!isNull) schedules.push(scheduleObj);
  });

  const data = { ...metaData, schedules };

  return data;
};

const createJson = () => {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheets = ss.getSheets();

  const clubs = [];
  let schoolEvents;

  sheets.forEach((sheet) => {
    const sheetName = sheet.getName().toUpperCase();
    if (sheetName === "TEMPLATE") return;
    else if (sheetName === "SCHOOL_EVENTS") {
      schoolEvents = getSchoolEvents(sheet);
      return;
    }

    const data = getClubData(sheet);

    clubs.push(data);
  });

  return { lastUpdateAt: new Date(), schoolEvents, clubs };
};

const getSchoolEvents = (sheet) => {
  const lastRowSheet = sheet.getLastRow();
  const values = sheet.getRange(`A2:B${lastRowSheet}`).getValues();
  return values.map((event) => {
    return { date: event[0], summary: event[1] };
  });
};

const doGet = (e) => {
  const data = createJson();

  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(
    ContentService.MimeType.JSON,
  );
};
