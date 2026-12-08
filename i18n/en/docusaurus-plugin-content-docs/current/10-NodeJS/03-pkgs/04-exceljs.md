---
title: Working with Excel Files in ExcelJS
sidebar_label: ExcelJS
description: ExcelJS is a Node.js package for reading, manipulating, and writing Excel files in XLSX format. These notes cover the basics, workbooks and worksheets, cell styles, merging cells, inserting images, and file input and output.
last_update:
  date: 2025-12-10
keywords: [npm libraries, npm packages, exceljs, excel, xlsx, spreadsheet, workbook, worksheet]
tags: [npm packages]
---

:::note
These notes are based on **ExcelJS v4**.
:::

## **Why ExcelJS?** {#為什麼選擇-exceljs}

### **Some Background** {#前情提要}

Most Node.js projects I'd worked on used `xlsx` (SheetJS) for Excel files. Then a vulnerability scan at work flagged the version we were using. When I looked into it, the public npm registry was still serving `xlsx` 0.18.5, several years after that release. The patched builds came from the [official SheetJS CDN](https://docs.sheetjs.com/docs/getting-started/installation/nodejs/#legacy-endpoints) as tarballs you can install with a package manager. We were installing directly from the npm registry, so I gave `exceljs` a try. A few things stood out once I'd used it:

- **npm distribution**: I could get it from the npm registry, and the community was still fairly active.
- **Styling**: I could set fonts, colors, borders, fills, and alignment. That gave me much more control than I'd had with the free version of `xlsx`.
- **Image insertion**: Useful when a report needs a logo or a chart screenshot.
- **Streaming support**: The streaming API handles large files without loading the entire file into memory at once.
- **TypeScript definitions**: A better development experience.


<br/>


## **The Basics: How Excel Files Are Structured** {#基本概念excel-的結構}

Before writing code, it helps to understand the structure and terminology of an Excel file. Once you know the parts, the ExcelJS API makes a lot more sense.

### **The Excel File Hierarchy** {#excel-檔案的層級結構}

When you open an Excel file:

1. The **whole file** is a **workbook**.
2. Each tab along the bottom is a **worksheet**.
3. Each worksheet contains a table: horizontal lines are **rows**, and vertical lines are **columns**.
4. The intersection of a row and column is a **cell**.

Here's what that looks like:

![Excel file structure](@site/docs/10-NodeJS/03-pkgs/assets/excel-structure.svg#en)

### **The ExcelJS Workflow** {#exceljs-的操作流程}

With that structure in mind, generating an Excel file with ExcelJS follows this general workflow:

![ExcelJS workflow](@site/docs/10-NodeJS/03-pkgs/assets/exceljs-workflow.svg#en)


<br/>


## **Workbook** {#workbook活頁簿}

A workbook represents the whole Excel file. Every operation starts with creating one.

### **Creating a Workbook** {#建立-workbook}

```typescript
const workbook = new ExcelJS.Workbook();
```


### **Setting File Properties** {#設定檔案屬性}

You can set metadata that appears under **File → Info** in Excel:

```typescript
workbook.creator = 'Bosh';
workbook.lastModifiedBy = 'Bosh';
workbook.created = new Date(2024, 11, 1);
workbook.modified = new Date();
```


### **Workbook Properties** {#workbook-屬性一覽}

| Property             | Type          | Description             |
| :--------------- | :------------ | :--------------- |
| `creator`        | `string`      | Creator name       |
| `lastModifiedBy` | `string`      | Name of the last editor |
| `created`        | `Date`        | Creation time         |
| `modified`       | `Date`        | Last modified time     |
| `lastPrinted`    | `Date`        | Last printed time     |
| `worksheets`     | `Worksheet[]` | Array of all worksheets |

---

## **Worksheet** {#worksheet工作表}

Each worksheet is an independent table, represented by a tab at the bottom of Excel. A workbook can contain many worksheets.

### **Adding a Worksheet** {#新增工作表}

**API signature:**

```typescript
workbook.addWorksheet(name?: string, options?: Partial<AddWorksheetOptions>): Worksheet
```

**AddWorksheetOptions:**

| Property           | Type              | Description                           |
| :------------- | :---------------- | :----------------------------- |
| `properties`   | `object`          | Worksheet properties, such as `tabColor`      |
| `views`        | `WorksheetView[]` | View settings, such as frozen panes and hidden gridlines |
| `pageSetup`    | `object`          | Page setup, such as paper size and orientation     |
| `headerFooter` | `object`          | Header and footer settings                   |

**Example:**

```typescript
// Basic usage
const worksheet = workbook.addWorksheet('Employee data');

// Set a tab color to make worksheets easier to tell apart
const sheet1 = workbook.addWorksheet('Sales Report', {
  properties: { tabColor: { argb: 'FF0000FF' } } // Blue tab
});

// Hide gridlines for a cleaner report
const sheet2 = workbook.addWorksheet('Print', {
  views: [{ showGridLines: false }]
});

// Freeze the top row so headers stay visible while scrolling through large datasets
const sheet3 = workbook.addWorksheet('Large Dataset', {
  views: [{ state: 'frozen', ySplit: 1 }]
});

// Freeze the top row and first column
const sheet4 = workbook.addWorksheet('Cross Tab', {
  views: [{ state: 'frozen', xSplit: 1, ySplit: 1 }]
});
```

### **Getting a Worksheet** {#取得工作表}

**API signature:**

```typescript
workbook.getWorksheet(indexOrName?: number | string): Worksheet | undefined
workbook.eachSheet(callback: (worksheet: Worksheet, id: number) => void): void
```

**Example:**

```typescript
// Get by name
const worksheet = workbook.getWorksheet('Employee data');

// Get by ID (IDs start at 1 but may have gaps after worksheets are deleted)
const worksheetById = workbook.getWorksheet(1);

// Access the array directly (zero-based index)
const firstWorksheet = workbook.worksheets[0];

// Iterate over all worksheets
workbook.eachSheet((worksheet, sheetId) => {
  console.log(`Worksheet ${sheetId}: ${worksheet.name}`);
});
```

### **Removing a Worksheet** {#刪除工作表}

**API signature:**

```typescript
workbook.removeWorksheet(indexOrName: number | string): void
```

**Example:**

```typescript
const sheet = workbook.addWorksheet('Temporary');
workbook.removeWorksheet(sheet.id);
```


<br/>


## **Column** {#column欄}

Columns run vertically and are labeled A, B, C, and so on. In ExcelJS, defining `columns` sets each column's header, width, and default style.

### **Defining Columns** {#定義欄位結構}

A column definition includes its header, key, width, and style. Once defined, you can add data as objects, and the keys map values to the right columns.

**Column definition properties:**

| Property           | Type      | Description                       |
| :------------- | :-------- | :------------------------- |
| `header`       | `string`  | Column header (displayed in the first row) |
| `key`          | `string`  | Key used to map object properties   |
| `width`        | `number`  | Column width                   |
| `style`        | `Style`   | Default column style             |
| `hidden`       | `boolean` | Whether the column is hidden               |
| `outlineLevel` | `number`  | Outline level                   |

**Example:**

```typescript
worksheet.columns = [
  { header: 'Employee ID', key: 'id', width: 12 },
  { header: 'Name', key: 'name', width: 15 },
  { header: 'Department', key: 'department', width: 15 },
  { header: 'Salary', key: 'salary', width: 15, style: { numFmt: '#,##0' } },
  { header: 'Hire date', key: 'hireDate', width: 15, style: { numFmt: 'yyyy/mm/dd' } }
];
```

With the columns defined, adding data is straightforward:

```typescript
// Add an object; keys map to the corresponding columns
worksheet.addRow({ 
  id: 1, 
  name: 'Xiaoming Wang', 
  department: 'R&D',
  salary: 65000, 
  hireDate: new Date('2020-04-15')
});
```

The resulting Excel sheet looks like this:

| Employee ID |  Name  |  Department  |  Salary  |   Hire date   |
| :------: | :----: | :----: | :----: | :--------: |
|    1     | Xiaoming Wang | R&D | 65,000 | 2020/04/15 |

### **Accessing and Updating Columns** {#存取和修改欄位}

**API signature:**

```typescript
worksheet.getColumn(indexOrKey: number | string): Column
```

**Column properties:**

| Property           | Type      | Description               |
| :------------- | :-------- | :----------------- |
| `width`        | `number`  | Column width           |
| `hidden`       | `boolean` | Whether it is hidden           |
| `outlineLevel` | `number`  | Outline level           |
| `collapsed`    | `boolean` | Whether it is collapsed (readonly)   |
| `style`        | `Style`   | Column style           |
| `values`       | `any[]`   | Values of all cells in the column |

**Example:**

```typescript
// Get by key
const idCol = worksheet.getColumn('id');

// Get by letter
const colB = worksheet.getColumn('B');

// Get by number (one-based)
const col3 = worksheet.getColumn(3);

// Update column properties
col3.width = 20;
col3.hidden = true; // Hide this column
```


<br/>


## **Row** {#row列}

Rows run horizontally and are numbered 1, 2, 3, and so on. The first row usually holds headers, with data starting in the second row.

### **Getting Rows** {#取得列}

**API signature:**

```typescript
worksheet.getRow(rowNumber: number): Row
worksheet.getRows(startRow: number, length: number): Row[] | undefined
worksheet.lastRow: Row | undefined  // Readonly property
```

**Row properties:**

| Property              | Type      | Description                     |
| :---------------- | :-------- | :----------------------- |
| `height`          | `number`  | Row height                     |
| `hidden`          | `boolean` | Whether it is hidden                 |
| `outlineLevel`    | `number`  | Outline level                 |
| `collapsed`       | `boolean` | Whether it is collapsed (readonly)         |
| `values`          | `any[]`   | Values of all cells in the row       |
| `cellCount`       | `number`  | Number of cells (readonly)       |
| `actualCellCount` | `number`  | Number of nonempty cells (readonly) |

**Example:**

```typescript
// Get row 5 (creates an empty row if it does not exist)
const row = worksheet.getRow(5);

// Get 3 rows, starting at row 5
const rows = worksheet.getRows(5, 3);

// Get the last row
const lastRow = worksheet.lastRow;
```

### **Adding Rows** {#新增資料列}

**API signature:**

```typescript
worksheet.addRow(data: any[] | object): Row
worksheet.addRows(data: (any[] | object)[]): Row[]
```

**Example:**

```typescript
// Option 1: an object (requires columns to be defined first)
worksheet.addRow({ id: 1, name: 'Xiaoming Wang' });

// Option 2: an array (maps to A, B, C, ... in order)
worksheet.addRow([1, 'Xiaoming Wang', 'R&D']);

// Option 3: add a batch
worksheet.addRows([
  [2, 'Xiaohua Li', 'Marketing'],
  [3, 'Xiaomei Zhang', 'HR'],
  { id: 4, name: 'Daming Chen', department: 'Finance' } // Objects and arrays can be mixed
]);
```

### **Setting Row Properties** {#設定列的屬性}

```typescript
const row = worksheet.getRow(1);

// Set row height
row.height = 30;

// Hide this row
row.hidden = true;
```

### **Iterating Over Rows** {#遍歷所有列}

**API signature:**

```typescript
worksheet.eachRow(callback: (row: Row, rowNumber: number) => void): void
worksheet.eachRow(options: { includeEmpty: boolean }, callback: (row: Row, rowNumber: number) => void): void
```

**Example:**

```typescript
// Iterate only over rows containing data
worksheet.eachRow((row, rowNumber) => {
  console.log(`Row ${rowNumber}:`, row.values);
});

// Include empty rows
worksheet.eachRow({ includeEmpty: true }, (row, rowNumber) => {
  console.log(`Row ${rowNumber}`);
});
```


<br/>


## **Cell** {#cell儲存格}

A cell sits at the intersection of a row and a column. It is Excel's smallest unit of data, with an address such as `A1` (column A, row 1) or `B2` (column B, row 2). Most operations ultimately work on cells, whether setting values or applying styles.

### **Accessing Cells** {#存取儲存格}

**API signature:**

```typescript
worksheet.getCell(address: string): Cell                    // A1 notation
worksheet.getCell(row: number, col: number): Cell           // Row number, column number
row.getCell(indexOrKey: number | string): Cell              // Access through a Row
```

**Example:**

```typescript
// A1 notation (the most common approach)
const cell = worksheet.getCell('A1');

// Row and column numbers
const cellByCoordinates = worksheet.getCell(1, 1); // Row 1, column 1

// Access through a Row object
const row = worksheet.getRow(1);
const cellByNumber = row.getCell(1);      // By number
const cellByLetter = row.getCell('A');    // By letter
const cellByKey = row.getCell('name'); // By column key
```

### **Setting Cell Values** {#設定儲存格的值}

**A cell's value can have the following types:**

| Type      | Description                   | Example            |
| :-------- | :--------------------- | :-------------- |
| `null`    | Empty value                   | `null`          |
| `number`  | Number                   | `123`, `3.14`   |
| `string`  | String                   | `'Hello'`       |
| `boolean` | Boolean                 | `true`, `false` |
| `Date`    | Date                   | `new Date()`    |
| `object`  | Formulas, hyperlinks, rich text, etc. | See examples below      |

**Example:**

```typescript
// Basic values
worksheet.getCell('A1').value = 'Hello';
worksheet.getCell('A2').value = 123;
worksheet.getCell('A3').value = new Date();
worksheet.getCell('A4').value = true;

// Formula
worksheet.getCell('A5').value = { formula: 'SUM(A2:A4)', result: 123 };

// Hyperlink
worksheet.getCell('A6').value = {
  text: 'Click to visit Google',
  hyperlink: 'https://www.google.com',
  tooltip: 'Visit the Google homepage'
};

// Internal link to another worksheet
worksheet.getCell('A7').value = {
  text: 'Go to Sheet2',
  hyperlink: "#'Sheet2'!A1"
};
```

### **Iterating Over Cells** {#遍歷儲存格}

**API signature:**

```typescript
row.eachCell(callback: (cell: Cell, colNumber: number) => void): void
row.eachCell(options: { includeEmpty: boolean }, callback: (cell: Cell, colNumber: number) => void): void
```

**Example:**

```typescript
// Iterate only over cells containing values
row.eachCell((cell, colNumber) => {
  console.log(`Cell ${colNumber} = ${cell.value}`);
});

// Include empty cells
row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
  console.log(`Cell ${colNumber} = ${cell.value}`);
});
```


<br/>


## **Merging Cells** {#合併儲存格}

Reports often need merged cells, for example a title spanning several columns.

![Merging cells](@site/docs/10-NodeJS/03-pkgs/assets/merge-cells.svg#en)

**API signature:**

```typescript
worksheet.mergeCells(range: string): void                           // A range such as 'A1:D1'
worksheet.mergeCells(startCell: string, endCell: string): void      // 'A1', 'D1'
worksheet.mergeCells(top: number, left: number, bottom: number, right: number): void
worksheet.unMergeCells(range: string): void
```

**Example:**

```typescript
// Use a range string
worksheet.mergeCells('A1:D1');

// Use start and end cells
// worksheet.mergeCells('A1', 'D1');

// Use coordinates (startRow, startCol, endRow, endCol)
// worksheet.mergeCells(1, 1, 1, 4);

// Set the merged cell's value and style on the top-left cell
worksheet.getCell('A1').value = '2024 Annual Sales Report';
worksheet.getCell('A1').font = { size: 16, bold: true };
worksheet.getCell('A1').alignment = { horizontal: 'center', vertical: 'middle' };

// Unmerge
worksheet.unMergeCells('A1');
```

After merging, set the value and styles on the top-left cell.


<br/>


## **Styling** {#樣式設定}

Styling is where I found ExcelJS most useful compared with the free version of `xlsx`. You can control everything from number formats to fills and borders.

### **Number Formats (numFmt)** {#數字格式-numfmt}

Number formats control how values are displayed. They come up all the time in reports.

**Common number formats:**

| Format string              | Description       | Example                |
| :-------------------- | :--------- | :------------------ |
| `#,##0`               | Integer with thousands separators | 1,234,567           |
| `#,##0.00`            | Decimal with thousands separators | 1,234.56            |
| `0.00%`               | Percentage     | 85.00%              |
| `"NT$"#,##0`          | New Taiwan dollars     | NT$1,234            |
| `yyyy/mm/dd`          | Date       | 2024/12/01          |
| `yyyy-mm-dd hh:mm:ss` | Date and time   | 2024-12-01 10:30:00 |

**Example:**

```typescript
worksheet.getCell('A1').value = 0.85;
worksheet.getCell('A1').numFmt = '0.00%'; // Displays 85.00%

worksheet.getCell('A2').value = 1234567;
worksheet.getCell('A2').numFmt = '#,##0'; // Displays 1,234,567
```

### **Fonts (font)** {#字型-font}

**Font properties:**

| Property        | Type                              | Description                   |
| :---------- | :-------------------------------- | :--------------------- |
| `name`      | `string`                          | Font name, such as `'Arial'` |
| `size`      | `number`                          | Font size               |
| `family`    | `number`                          | Font family (1-14)       |
| `bold`      | `boolean`                         | Bold                   |
| `italic`    | `boolean`                         | Italic                   |
| `underline` | `boolean \| 'single' \| 'double'` | Underline                   |
| `strike`    | `boolean`                         | Strikethrough                 |
| `color`     | `{ argb: string }`                | Color (AARRGGBB format)  |
| `vertAlign` | `'superscript' \| 'subscript'`    | Superscript/subscript              |

**Example:**

```typescript
worksheet.getCell('A1').font = {
  name: 'Arial',
  size: 14,
  bold: true,
  italic: true,
  underline: true,
  strike: true,
  color: { argb: 'FFFF0000' } // Red
};
```

Colors use `AARRGGBB`: AA is the alpha channel (`FF` is opaque), and RR, GG, and BB are red, green, and blue. For example:
- `'FFFF0000'` = red
- `'FF00FF00'` = green
- `'FF0000FF'` = blue
- `'FFFFFFFF'` = white

### **Alignment (alignment)** {#對齊-alignment}

**Alignment properties:**

| Property           | Type                                                   | Description                            |
| :------------- | :----------------------------------------------------- | :------------------------------ |
| `horizontal`   | `'left' \| 'center' \| 'right' \| 'fill' \| 'justify'` | Horizontal alignment                        |
| `vertical`     | `'top' \| 'middle' \| 'bottom' \| 'distributed'`       | Vertical alignment                        |
| `wrapText`     | `boolean`                                              | Wrap text                        |
| `indent`       | `number`                                               | Indent                            |
| `textRotation` | `number \| 'vertical'`                                 | Text rotation (-90 to 90 degrees) or vertical text |
| `shrinkToFit`  | `boolean`                                              | Shrink text to fit the column              |

**Example:**

```typescript
worksheet.getCell('A1').alignment = {
  horizontal: 'center',
  vertical: 'middle',
  wrapText: true,
  indent: 2,
  textRotation: 45
};
```

### **Borders (border)** {#邊框-border}

**Border properties:**

| Property       | Type                  | Description   |
| :--------- | :-------------------- | :----- |
| `top`      | `Partial<Border>`         | Top border |
| `left`     | `Partial<Border>`         | Left border |
| `bottom`   | `Partial<Border>`         | Bottom border |
| `right`    | `Partial<Border>`         | Right border |
| `diagonal` | `Partial<BorderDiagonal>` | Diagonal |

**Border:**

| Property    | Type                                                                | Description     |
| :------ | :------------------------------------------------------------------ | :------- |
| `style` | `'thin' \| 'medium' \| 'thick' \| 'dotted' \| 'dashed' \| 'double'` | Border style |
| `color` | `{ argb: string }`                                                  | Border color |

**Example:**

```typescript
// Thin borders on all four sides
worksheet.getCell('A1').border = {
  top: { style: 'thin' },
  left: { style: 'thin' },
  bottom: { style: 'thin' },
  right: { style: 'thin' }
};

// Colored borders
worksheet.getCell('A2').border = {
  top: { style: 'thick', color: { argb: 'FF0000FF' } },
  left: { style: 'thick', color: { argb: 'FF0000FF' } },
  bottom: { style: 'thick', color: { argb: 'FF0000FF' } },
  right: { style: 'thick', color: { argb: 'FF0000FF' } }
};
```

### **Fills (fill)** {#填充-fill}

**Pattern fill properties:**

| Property      | Type                                                   | Description     |
| :-------- | :----------------------------------------------------- | :------- |
| `type`    | `'pattern'`                                            | Fill type |
| `pattern` | `'solid' \| 'darkVertical' \| 'darkHorizontal' \| ...` | Pattern type |
| `fgColor` | `{ argb: string }`                                     | Foreground color   |
| `bgColor` | `{ argb: string }`                                     | Background color   |

**Gradient fill properties:**

| Property       | Type                                              | Description                  |
| :--------- | :------------------------------------------------ | :-------------------- |
| `type`     | `'gradient'`                                      | Fill type              |
| `gradient` | `'angle' \| 'path'`                               | Gradient type              |
| `degree`   | `number`                                          | Angle (for angle gradients)  |
| `center`   | `{ left: number, top: number }`                   | Center point (for path gradients) |
| `stops`    | `{ position: number, color: { argb: string } }[]` | Gradient stops            |

**Example:**

```typescript
// Solid background
worksheet.getCell('A1').fill = {
  type: 'pattern',
  pattern: 'solid',
  fgColor: { argb: 'FFFFFF00' } // Yellow background
};

// Gradient
worksheet.getCell('A2').fill = {
  type: 'gradient',
  gradient: 'angle',
  degree: 0,
  stops: [
    { position: 0, color: { argb: 'FF0000FF' } },
    { position: 1, color: { argb: 'FFFFFFFF' } }
  ]
};
```

### **Applying Styles to a Whole Column or Row** {#套用樣式到整欄或整列}

To apply the same style to an entire column or row:

```typescript
// Make the whole column bold
worksheet.getColumn('A').font = { bold: true };

// Set a background color for the whole row
worksheet.getRow(1).fill = {
  type: 'pattern',
  pattern: 'solid',
  fgColor: { argb: 'FF4472C4' }
};
worksheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
```

---

## **Images** {#圖片}

You can also drop in an image if a report needs a company logo or a chart screenshot.

### **Adding an Image to a Workbook** {#新增圖片到-workbook}

**API signature:**

```typescript
workbook.addImage(options: ImageOptions): number  // Returns an imageId
```

**ImageOptions:**

| Property        | Type                       | Description                     |
| :---------- | :------------------------- | :----------------------- |
| `filename`  | `string`                   | File path (Node.js) |
| `buffer`    | `Buffer`                   | Image Buffer              |
| `base64`    | `string`                   | Base64-encoded image        |
| `extension` | `'png' \| 'jpeg' \| 'gif'` | Image format                 |

**Example:**

```typescript
// Add from a file path (Node.js)
const imageId1 = workbook.addImage({
  filename: 'logo.png',
  extension: 'png'
});

// Add from a Buffer
const imageId2 = workbook.addImage({
  buffer: fs.readFileSync('logo.png'),
  extension: 'png'
});

// Add from Base64 (common on the frontend)
const imageId3 = workbook.addImage({
  base64: 'data:image/png;base64,iVBORw0KGgo...',
  extension: 'png'
});
```

### **Placing an Image in a Worksheet** {#把圖片放到工作表}

**API signature:**

```typescript
worksheet.addImage(imageId: number, range: string): void
worksheet.addImage(imageId: number, options: ImagePosition): void
```

**ImagePosition:**

| Property         | Type                                      | Description             |
| :----------- | :---------------------------------------- | :--------------- |
| `tl`         | `{ col: number, row: number }`            | Top-left position       |
| `br`         | `{ col: number, row: number }`            | Bottom-right position       |
| `ext`        | `{ width: number, height: number }`       | Image dimensions (pixels) |
| `editAs`     | `'oneCell' \| 'absolute'`                 | Edit mode         |
| `hyperlinks` | `{ hyperlink: string, tooltip?: string }` | Image hyperlink       |

**Example:**

```typescript
// Position with a cell range
worksheet.addImage(imageId1, 'A1:C5');

// Use precise coordinates and dimensions
worksheet.addImage(imageId2, {
  tl: { col: 0, row: 0 },      // Top-left position
  ext: { width: 200, height: 100 } // Image dimensions in pixels
});
```

---

## **Reading and Writing Files** {#檔案讀寫}

ExcelJS can read and write Excel files through the filesystem, streams, or buffers. On the frontend, a buffer is usually used to generate a file for the user to download.

### **Writing Files** {#寫入檔案}

There are three ways to write a file: directly to the filesystem, to a stream, or to a buffer. All three work in Node.js, but the browser only supports `writeBuffer()`.

**API signature:**

```typescript
workbook.xlsx.writeFile(filename: string): Promise<void>
workbook.xlsx.write(stream: Stream): Promise<void>
workbook.xlsx.writeBuffer(): Promise<Buffer>
```

**Example:**

```typescript
// Write to a file (Node.js)
await workbook.xlsx.writeFile('output.xlsx');

// Write to a stream (Node.js)
const stream = fs.createWriteStream('output.xlsx');
await workbook.xlsx.write(stream);

// Generate a Buffer (frontend or backend)
const buffer = await workbook.xlsx.writeBuffer();
```

### **Reading Files** {#讀取檔案}

Reading has the same three options: the filesystem, a stream, or a buffer.

**API signature:**

```typescript
workbook.xlsx.readFile(filename: string): Promise<Workbook>
workbook.xlsx.read(stream: Stream): Promise<Workbook>
workbook.xlsx.load(buffer: Buffer): Promise<Workbook>
```

**Example:**

```typescript
const workbook = new ExcelJS.Workbook();

// Read from a file (Node.js)
await workbook.xlsx.readFile('input.xlsx');

// Read from a stream (Node.js)
const stream = fs.createReadStream('input.xlsx');
await workbook.xlsx.read(stream);

// Read from a Buffer (frontend or backend)
await workbook.xlsx.load(buffer);
```

---

## **Practical Examples: An Employee Spreadsheet** {#實用範例員工資料表}

Let's use an employee spreadsheet to demonstrate exporting, importing, and handling large files. All three examples share this data structure:

### **Data Structure** {#資料結構}

| Field         | Type     | Description     |
| :----------- | :------- | :------- |
| `id`         | `number` | Employee ID |
| `name`       | `string` | Name     |
| `department` | `string` | Department     |
| `salary`     | `number` | Salary     |
| `hireDate`   | `Date`   | Hire date   |

**TypeScript interface and shared row validation helper:**

```typescript
import type { Row } from 'exceljs';

interface Employee {
  id: number;
  name: string;
  department: string;
  salary: number;
  hireDate: Date;
}


function readEmployee(row: Row): Employee {
  const id = row.getCell(1).value;
  const name = row.getCell(2).value;
  const department = row.getCell(3).value;
  const salary = row.getCell(4).value;
  const hireDate = row.getCell(5).value;

  if (
    typeof id !== 'number' ||
    typeof name !== 'string' ||
    typeof department !== 'string' ||
    typeof salary !== 'number' ||
    !(hireDate instanceof Date) ||
    Number.isNaN(hireDate.getTime())
  ) {
    throw new Error(`Invalid employee data on row ${row.number}`);
  }

  return { id, name, department, salary, hireDate };
}
```

**Excel file format:**

| Employee ID |  Name  |  Department  |   Salary    |   Hire date   |
| :------: | :----: | :----: | :-------: | :--------: |
|    1     | Xiaoming Wang | R&D | NT$65,000 | 2020/04/15 |
|    2     | Xiaohua Li | Marketing | NT$55,000 | 2021/08/01 |
|    3     | Xiaomei Zhang | HR | NT$50,000 | 2022/02/10 |

---

### **Example 1: Export an Employee Spreadsheet for Download in the Browser** {#範例一匯出員工資料表前端下載}

This example generates an Excel file on the frontend and lets the user download it. The key is to call `writeBuffer()`, convert the buffer to a Blob, and trigger the download.

```typescript
import ExcelJS from 'exceljs';

interface Employee {
  id: number;
  name: string;
  department: string;
  salary: number;
  hireDate: Date;
}

const exportEmployeeReport = async (employees: Employee[]) => {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'HR System';
  workbook.created = new Date();

  // Create a worksheet and freeze the header row
  const worksheet = workbook.addWorksheet('Employee data', {
    views: [{ state: 'frozen', ySplit: 1 }]
  });

  // Define columns
  worksheet.columns = [
    { header: 'Employee ID', key: 'id', width: 12 },
    { header: 'Name', key: 'name', width: 15 },
    { header: 'Department', key: 'department', width: 15 },
    { header: 'Salary', key: 'salary', width: 15, style: { numFmt: '"NT$"#,##0' } },
    { header: 'Hire date', key: 'hireDate', width: 15, style: { numFmt: 'yyyy/mm/dd' } }
  ];

  // Style the header row
  const headerRow = worksheet.getRow(1);
  headerRow.font = { bold: true, color: { argb: 'FFFFFFFF' } };
  headerRow.fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF4472C4' }
  };
  headerRow.alignment = { horizontal: 'center', vertical: 'middle' };
  headerRow.height = 25;

  // Add data
  employees.forEach(emp => {
    worksheet.addRow(emp);
  });

  // Add borders to every cell
  worksheet.eachRow((row) => {
    row.eachCell((cell) => {
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' }
      };
    });
  });

  return workbook.xlsx.writeBuffer();
};

// Download in the browser
const handleDownload = async () => {
  const employees: Employee[] = [
    { id: 1, name: 'Xiaoming Wang', department: 'R&D', salary: 65000, hireDate: new Date('2020-04-15') },
    { id: 2, name: 'Xiaohua Li', department: 'Marketing', salary: 55000, hireDate: new Date('2021-08-01') },
    { id: 3, name: 'Xiaomei Zhang', department: 'HR', salary: 50000, hireDate: new Date('2022-02-10') }
  ];

  const buffer = await exportEmployeeReport(employees);

  // Create a Blob and trigger the download
  const blob = new Blob([buffer], { 
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
  });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = 'employee-report.xlsx';
  document.body.append(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
};
```

---

### **Example 2: Import and Display an Employee Spreadsheet in the Browser** {#範例二匯入員工資料表前端讀取並顯示}

This example reads an Excel file uploaded by the user and displays the data on the page. Read the file with `file.arrayBuffer()`, pass the result to `workbook.xlsx.load()`, and use the earlier `readEmployee()` helper to check the cell values.

```tsx
import { useState } from 'react';
import ExcelJS from 'exceljs';

interface Employee {
  id: number;
  name: string;
  department: string;
  salary: number;
  hireDate: Date;
}

const parseEmployeeExcel = async (file: File): Promise<Employee[]> => {
  // Read the file as an ArrayBuffer
  const arrayBuffer = await file.arrayBuffer();
  
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(arrayBuffer);

  // Get the first worksheet
  const worksheet = workbook.worksheets[0];
  if (!worksheet) {
    throw new Error('No worksheet found');
  }

  const employees: Employee[] = [];

  // Read from the second row (the first contains headers)
  worksheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return; // Skip the header row

    employees.push(readEmployee(row));
  });

  return employees;
};

// Example React component
const EmployeeImport: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const data = await parseEmployeeExcel(file);
      setEmployees(data);
      setError(null);
    } catch (err) {
      setError('Failed to read the file');
      console.error(err);
    }
  };

  return (
    <div>
      <input type="file" accept=".xlsx" onChange={handleFileChange} />
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {employees.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Name</th>
              <th>Department</th>
              <th>Salary</th>
              <th>Hire date</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(emp => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.department}</td>
                <td>{emp.salary.toLocaleString()}</td>
                <td>{emp.hireDate.toLocaleDateString(undefined, { timeZone: 'UTC' })}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};
```

---

### **Example 3: Streaming Large Files** {#範例三大檔案串流處理}

Loading a large Excel file—say, tens of thousands of records—in the usual way can consume a lot of memory. Use the streaming API to process data as you read it, or release memory as you write.

:::caution
The streaming API is intended for Node.js and is unavailable in browsers.
:::

**Streaming writes:**

```typescript
import ExcelJS from 'exceljs';

const exportLargeEmployeeData = async (getEmployeeBatch: (offset: number, limit: number) => Promise<Employee[]>) => {
  const workbook = new ExcelJS.stream.xlsx.WorkbookWriter({
    filename: 'employees-large.xlsx',
    useStyles: true,
    useSharedStrings: true
  });

  const worksheet = workbook.addWorksheet('Employee data');

  worksheet.columns = [
    { header: 'Employee ID', key: 'id', width: 12 },
    { header: 'Name', key: 'name', width: 15 },
    { header: 'Department', key: 'department', width: 15 },
    { header: 'Salary', key: 'salary', width: 15 },
    { header: 'Hire date', key: 'hireDate', width: 15, style: { numFmt: 'yyyy/mm/dd' } }
  ];

  // Fetch and write data in batches
  const batchSize = 1000;
  let offset = 0;

  while (true) {
    const batch = await getEmployeeBatch(offset, batchSize);
    
    if (batch.length === 0) break;

    // Write each row and commit it to release memory
    for (const emp of batch) {
      worksheet.addRow(emp).commit();
    }

    offset += batch.length;
    console.log(`Processed ${offset} records`);
  }

  worksheet.commit();
  await workbook.commit();
  
  console.log('Export complete');
};
```

**Streaming reads:**

Use `styles: 'cache'` so the reader recognizes the hire-date cells as dates. This walkthrough uses the same `readEmployee()` helper and skips the header on each worksheet.

```typescript
import ExcelJS from 'exceljs';

const importLargeEmployeeData = async (
  filename: string,
  onEmployee: (employee: Employee) => Promise<void>
) => {
  const workbookReader = new ExcelJS.stream.xlsx.WorkbookReader(filename, { styles: 'cache' });

  let rowCount = 0;

  for await (const worksheetReader of workbookReader) {
    for await (const row of worksheetReader) {
      // Skip the header row
      if (row.number === 1) continue;

      await onEmployee(readEmployee(row));
      rowCount++;

      if (rowCount % 1000 === 0) {
        console.log(`Processed ${rowCount} records`);
      }
    }
  }

  console.log(`Processed ${rowCount} records in total`);
};

// Usage example
await importLargeEmployeeData('employees-large.xlsx', async (employee) => {
  // Process each employee, for example by saving them to a database
  await saveToDatabase(employee);
});
```

---

## **Reference** {#reference}

- **[ExcelJS GitHub](https://github.com/exceljs/exceljs)**
- **[ExcelJS npm](https://www.npmjs.com/package/exceljs)**
