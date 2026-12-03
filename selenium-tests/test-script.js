
const { Builder, By, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const XLSX = require("xlsx");
const fs = require("fs");
const path = require("path");

// ==========================================
// 1. CẤU HÌNH
// ==========================================

// Địa chỉ website Laravel
const BASE_URL = "http://127.0.0.1:8000/";

// File dữ liệu kiểm thử
const DATA_FILE = path.join(__dirname, "data.xlsx");

// File lưu kết quả
const RESULT_FILE = path.join(__dirname, "test-results.txt");


// ==========================================
// 2. DỮ LIỆU KIỂM THỬ MẶC ĐỊNH
// ==========================================

const defaultTestCases = [
    {
        TestCaseID: "TC01",
        Description: "Tìm kiếm theo tên sách",
        Keyword: "Harry Potter",
        ExpectedCount: 3,
        ExpectedTitlesJSON: JSON.stringify([
            "Harry Potter và Hòn Đá Phù Thủy",
            "Harry Potter và tên tù nhân ngục Azkaban",
            "Harry Potter và Hoàng Tử Lai"
        ])
    },

    {
        TestCaseID: "TC02",
        Description: "Tìm kiếm theo tên tác giả",
        Keyword: "J.K. Rowling",
        ExpectedCount: 3,
        ExpectedTitlesJSON: JSON.stringify([
            "Harry Potter và Hòn Đá Phù Thủy",
            "Harry Potter và tên tù nhân ngục Azkaban",
            "Harry Potter và Hoàng Tử Lai"
        ])
    },

    {
        TestCaseID: "TC03",
        Description: "Tìm kiếm theo thể loại",
        Keyword: "Văn học nước ngoài",
        ExpectedCount: 4,
        ExpectedTitlesJSON: JSON.stringify([
            "Harry Potter và Hòn Đá Phù Thủy",
            "Harry Potter và tên tù nhân ngục Azkaban",
            "Cây Cam Ngọt Của Tôi",
            "Harry Potter và Hoàng Tử Lai"
        ])
    },

    {
        TestCaseID: "TC04",
        Description: "Tìm kiếm theo một phần tên sách",
        Keyword: "Big Step",
        ExpectedCount: 2,
        ExpectedTitlesJSON: JSON.stringify([
            "Big Step 1",
            "Big Step 2"
        ])
    },

    {
        TestCaseID: "TC05",
        Description: "Tìm kiếm từ khóa không tồn tại",
        Keyword: "xyzabc123",
        ExpectedCount: 0,
        ExpectedTitlesJSON: "[]"
    },

    {
        TestCaseID: "TC06",
        Description: "Để trống từ khóa",
        Keyword: "",
        ExpectedCount: 8,
        ExpectedTitlesJSON: "[]"
    },

    {
        TestCaseID: "TC07",
        Description: "Tìm kiếm bằng ký tự đặc biệt",
        Keyword: "@#$%^",
        ExpectedCount: 0,
        ExpectedTitlesJSON: "[]"
    }
];


// ==========================================
// 3. ĐỌC DỮ LIỆU KIỂM THỬ
// ==========================================

function readTestData() {

    // Nếu có file Excel thì đọc dữ liệu từ Excel
    if (fs.existsSync(DATA_FILE)) {

        const workbook = XLSX.readFile(DATA_FILE);

        const sheet = workbook.Sheets[workbook.SheetNames[0]];

        const data = XLSX.utils.sheet_to_json(sheet);

        console.log("Đã đọc dữ liệu từ data.xlsx");

        return data;
    }

    // Nếu chưa có Excel thì sử dụng dữ liệu mặc định
    console.log("Không tìm thấy data.xlsx.");
    console.log("Sử dụng dữ liệu kiểm thử mặc định.");

    return defaultTestCases;
}


// ==========================================
// 4. CHỜ TRANG TẢI HOÀN TẤT
// ==========================================

async function waitForPage(driver) {

    await driver.wait(
        async () => {

            const state = await driver.executeScript(
                "return document.readyState"
            );

            return state === "complete";

        },
        10000,
        "Trang web tải quá thời gian cho phép"
    );
}


// ==========================================
// 5. THỰC HIỆN MỘT TEST CASE
// ==========================================

async function executeTest(driver, testCase) {

    const id = testCase.TestCaseID;

    const keyword = String(testCase.Keyword ?? "");

    const expectedCount = Number(testCase.ExpectedCount);

    const expectedTitles = JSON.parse(
        testCase.ExpectedTitlesJSON || "[]"
    );

    console.log("\nĐang thực hiện:", id);
    console.log("Từ khóa:", keyword || "(Để trống)");

    try {

        // Bước 1: Mở trang chủ
        await driver.get(BASE_URL);

        await waitForPage(driver);


        // Bước 2: Nhập từ khóa nếu có
        if (keyword.trim() !== "") {

            const searchInput = await driver.findElement(
                By.css('input[name="search"]')
            );

            await searchInput.clear();

            await searchInput.sendKeys(keyword);


            // Bước 3: Nhấn nút tìm kiếm
            const searchButton = await driver.findElement(
                By.css('form button[type="submit"]')
            );

            await searchButton.click();

            await waitForPage(driver);
        }


        // Bước 4: Lấy danh sách tên sách thực tế
        const titleElements = await driver.findElements(
            By.css("h3")
        );

        const actualTitles = [];

        for (const element of titleElements) {

            const title = (await element.getText()).trim();

            if (title !== "") {
                actualTitles.push(title);
            }
        }


        // Bước 5: So sánh kết quả thực tế và mong đợi
        const countPassed =
            actualTitles.length === expectedCount;

        const missingTitles = expectedTitles.filter(
            title => !actualTitles.includes(title)
        );

        const titlesPassed =
            missingTitles.length === 0;

        const passed =
            countPassed && titlesPassed;


        // Bước 6: Trả về kết quả
        return {

            id: id,

            description: testCase.Description || "",

            keyword: keyword || "(Để trống)",

            expected: expectedCount,

            actual: actualTitles.length,

            status: passed ? "PASS" : "FAIL",

            actualTitles: actualTitles,

            details: passed
                ? "Kết quả thực tế khớp với mong đợi"
                : `Tên sách còn thiếu: ${missingTitles.join(", ") || "Không có"}`

        };

    } catch (error) {

        return {

            id: id,

            description: testCase.Description || "",

            keyword: keyword || "(Để trống)",

            expected: expectedCount,

            actual: "ERROR",

            status: "FAIL",

            actualTitles: [],

            details: error.message

        };
    }
}


// ==========================================
// 6. CHƯƠNG TRÌNH KIỂM THỬ CHÍNH
// ==========================================

async function runTests() {

    const testCases = readTestData();

    const options = new chrome.Options();

    // Nếu muốn chạy Chrome ẩn, bỏ dấu // ở dòng dưới
    // options.addArguments("--headless=new");


    // Khởi tạo trình duyệt Chrome
    const driver = await new Builder()
        .forBrowser("chrome")
        .setChromeOptions(options)
        .build();


    const results = [];

    try {

        // Chạy lần lượt từng test case
        for (const testCase of testCases) {

            const result = await executeTest(
                driver,
                testCase
            );

            results.push(result);


            // Hiển thị kết quả trên Terminal
            console.log(
                `[${result.status}] ${result.id}`
            );

            console.log(
                `Mong đợi: ${result.expected}`
            );

            console.log(
                `Thực tế: ${result.actual}`
            );

            console.log(
                `Chi tiết: ${result.details}`
            );

        }

    } finally {

        // Đóng trình duyệt sau khi kiểm thử
        await driver.quit();

    }


    // ======================================
    // 7. TỔNG HỢP KẾT QUẢ
    // ======================================

    const passedCount = results.filter(
        item => item.status === "PASS"
    ).length;

    const failedCount = results.length - passedCount;


    let report = "";

    report += "====================================\n";
    report += " KET QUA KIEM THU SELENIUM\n";
    report += " DU AN: SOUL STATION\n";
    report += "====================================\n";

    report += `Thoi gian: ${new Date().toLocaleString("vi-VN")}\n`;

    report += `Tong so test case: ${results.length}\n`;

    report += `PASS: ${passedCount}\n`;

    report += `FAIL: ${failedCount}\n`;

    report += "====================================\n\n";


    for (const result of results) {

        report += `Test Case: ${result.id}\n`;

        report += `Mo ta: ${result.description}\n`;

        report += `Tu khoa: ${result.keyword}\n`;

        report += `Ket qua mong doi: ${result.expected}\n`;

        report += `Ket qua thuc te: ${result.actual}\n`;

        report += `Trang thai: ${result.status}\n`;

        report += `Chi tiet: ${result.details}\n`;

        report += "------------------------------------\n";

    }


    // Ghi kết quả vào file TXT
    fs.writeFileSync(
        RESULT_FILE,
        report,
        "utf8"
    );


    console.log("\n====================================");

    console.log("HOAN THANH KIEM THU");

    console.log("Tong số test:", results.length);

    console.log("PASS:", passedCount);

    console.log("FAIL:", failedCount);

    console.log("Đã lưu kết quả vào test-results.txt");

    console.log("====================================");

}


// ==========================================
// 8. KHỞI CHẠY
// ==========================================

runTests().catch(error => {

    console.error("Lỗi chương trình:", error);

    process.exitCode = 1;

});
