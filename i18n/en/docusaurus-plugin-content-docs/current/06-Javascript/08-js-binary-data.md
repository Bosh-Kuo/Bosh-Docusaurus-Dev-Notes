---
title: "Binary Data in JavaScript: From Blob and FileReader to ArrayBuffer and Buffer"
sidebar_label: "Binary Data"
description: "A practical guide to binary data in JavaScript and Node.js, covering Blob, File, FileReader, ArrayBuffer, and Buffer through examples involving text, images, audio, and a Base64 encoder and decoder."
last_update:
  date: 2024-12-04
keywords: [JavaScript, Node.js, Binary Data, Blob, File, FileList, FileReader, ArrayBuffer, TypedArray, DataView, Buffer, Base64 Encoding]
tags: [Javascript]
---


## **Getting Started with Binary Data in JavaScript** {#初探-js-二進制基礎概念與關鍵類型}

### **What Is Binary Data?** {#什麼是二進制資料}

Text, images, music, and video are familiar to us, but a computer sees all of it as 0s and 1s. That is **binary data**.

Think of binary data as the computer's native language. Whether it is a file downloaded from a page or a stream processed by a backend server, binary data is underneath it all.

So when would we want to work with those bits ourselves? Common frontend tasks include:

- Uploading or downloading files, such as images and PDFs.
- Processing images or audio before sending them to a server.
- Handling streamed data, such as uploading large files in chunks.

Although we often use JavaScript for higher-level formats such as strings and JSON, it also has a complete set of tools for lower-level binary data.

### **JavaScript's Binary Data Family** {#js-的二進制資料家族}

Here's an overview of those tools. I've put their roles and common uses in a table for quick reference:

```
ArrayBuffer
 ├─ DataView
 └─ TypedArray
       ├─ Uint8Array
       ├─ Int16Array
       └─ ...
Blob
 ├─ File
 ├─ FileList
 └─ FileReader
Buffer (Node.js)
```

| Type | Purpose and features | Common uses |
| --------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------- |
| **ArrayBuffer** | A raw byte buffer that underlies other types. It has a fixed size by default. | Image processing, audio processing, network transfers |
| **TypedArray** | A structured array backed by `ArrayBuffer`, for data such as integers or floating-point values. | Encoding or decoding media, such as image pixels and audio waveforms |
| **DataView** | Flexible access to `ArrayBuffer`, allowing custom data layouts. | Parsing complex binary formats, custom file formats, and network protocols |
| **Blob** | A file-like object storing binary data, convenient for downloads and transfers. | File uploads, image processing, receiving backend data |
| **File** | Extends `Blob` to describe user-selected files, such as those from `<input type="file">`. | File uploads |
| **FileList** | A collection of files, usually from `<input type="file" multiple>`. | Batch uploads |
| **FileReader** | Reads files as text, ArrayBuffer, DataURL, and other formats. | File previews and reading file data |
| **Buffer** | A Node.js-specific type for efficient binary data processing. | Network requests and database data |

### **How the Types Work Together** {#二進制資料的協作關聯圖解}

![How Blob, File, FileReader, and ArrayBuffer fit together](https://res.cloudinary.com/djtoo8orh/image/upload/v1733299355/Docusaurus%20Blog/JS/Binary%20Data/JS-Binary-Data_e9rbax.png)

> Diagram based on [@**Binary Data: Blob, File, ArrayBuffer, FileReader...**](https://juejin.cn/post/7416924104039694377#heading-4)
> 

These tools work together. Uploading an image, for example, might involve these steps:

1. The user selects an image, producing a `File` object.
2. `FileReader` reads it as an `ArrayBuffer`.
3. For further processing, put a `TypedArray` view over the `ArrayBuffer`. Once you have decoded pixel values, that lets you read or write them directly.
4. Wrap the processed data in a new `Blob` for download or transfer.


<br/>


## **Blob: Working with Files and Data** {#blob從檔案到資料流的核心}

### **What a Blob Represents** {#blob-的定義與特性}

`Blob`, short for **Binary Large Object**, is a core JavaScript tool for binary files. It represents an immutable chunk of data: text, images, audio, or video. That data is typically assembled from one or more `ArrayBuffer` or `DOMString` values.

:::caution
A `Blob` cannot be modified. To change its contents, read them with a tool such as `FileReader` and create a new `Blob`.
:::


### **Creating a Blob** {#如何創建-blob}

Use the Blob constructor:

```tsx
new Blob(blobParts[, options])
```

- **blobParts**:
    - An `Array` whose parts can be `ArrayBuffer`, `ArrayBufferView`, `Blob`, or `DOMString` values.
- **options**:
    - `type`: the [MIME](https://zh.wikipedia.org/zh-tw/%E5%A4%9A%E7%94%A8%E9%80%94%E4%BA%92%E8%81%AF%E7%B6%B2%E9%83%B5%E4%BB%B6%E6%93%B4%E5%B1%95) type of the contents, defaulting to the empty string `""`.
    - `endings`: controls how strings containing `\n` line endings are written. The default is `"transparent"`.

**Example: a text-file Blob**

```tsx
const text = "Hello, Blob!";
const textBlob = new Blob([text], { type: "text/plain" });
console.log(textBlob); // Blob {size: 12, type: "text/plain"}
```

### **Blob Properties and Methods** {#blob-的屬性與方法}

- Properties
    - `size`: the total size of the stored data in bytes.
    - `type`: the stored data's format (**MIME** type).
- Methods
    - `slice()`: makes a new Blob containing the selected range of bytes.

**Example: slicing a Blob**

```tsx
const textBlob = new Blob(["Hello, world!"], { type: "text/plain" });
console.log(textBlob.size); // 13 bytes, including spaces and punctuation
console.log(textBlob.type); // text/plain

const largeBlob = new Blob(["This is a large blob"], { type: "text/plain" });
const slicedBlob = largeBlob.slice(0, 4); // Contains "This"
console.log(await slicedBlob.text()); // "This"
```

### **Practical Blob Examples** {#實戰blob-的常見應用}

**1. Downloading a file**
On the frontend, `URL.createObjectURL` creates a temporary URL for a Blob. Assign it to an `<a>` element's `href` to offer a download.

**React frontend example**:

```tsx
import React from "react";

const DownloadFile: React.FC = () => {
  const handleDownload = () => {
    const blob = new Blob(["This is a test file."], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "test.txt";
    a.click();

    URL.revokeObjectURL(url); // Release resources
  };

  return <button onClick={handleDownload}>Download File</button>;
};

export default DownloadFile;
```

**2. Displaying an image**
Similarly, assign a Blob URL to an image's `src` to display it.

**React frontend example**:

```tsx
import React, { useState } from "react";

const DisplayImage: React.FC = () => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImageUrl(url);
    }
  };

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleUpload} />
      {imageUrl && <img src={imageUrl} alt="Uploaded" style={{ maxWidth: "100%" }} />}
    </div>
  );
};

export default DisplayImage;
```

**3. Chunked uploads**
Chunking is useful for large file uploads. `Blob.slice` splits the file into pieces that can be uploaded individually through an API.

**Express backend example**:
Suppose the backend receives chunks from the frontend and merges them into a complete file. This example shows how to store and merge the chunks. In a production service, generate storage filenames on the server and validate each upload's chunk indexes, count, and size.

```tsx
import express, { Request, Response } from "express";
import fs from "fs";
import path from "path";

const app = express();
const UPLOAD_DIR = path.join(__dirname, "uploads");

app.use(express.json());

app.post("/upload", (req: Request, res: Response) => {
  const { chunk, filename, index } = req.body;

  const chunkPath = path.join(UPLOAD_DIR, `${filename}-${index}`);
  fs.writeFileSync(chunkPath, Buffer.from(chunk, "base64")); // Save the chunk

  res.status(200).send("Chunk uploaded");
});

app.post("/merge", (req: Request, res: Response) => {
  const { filename, totalChunks } = req.body;
  const filePath = path.join(UPLOAD_DIR, filename);

  const writeStream = fs.createWriteStream(filePath);
  for (let i = 0; i < totalChunks; i++) {
    const chunkPath = path.join(UPLOAD_DIR, `${filename}-${i}`);
    const data = fs.readFileSync(chunkPath);
    writeStream.write(data);
    fs.unlinkSync(chunkPath); // Delete the chunk
  }
  writeStream.end();

  res.status(200).send("File merged");
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
```


<br/>


## **File and FileList: Browser File Handling** {#file-與-filelist瀏覽器中的檔案處理}

### **File: A Specialized Blob** {#file特殊的blob物件}

`File` is JavaScript's type for files. It extends `Blob`, inheriting its properties and methods. Alongside `size` and `type`, it adds file-specific information:

- **`name`**: the filename, without its path.
- **`lastModified`**: the last-modified timestamp in milliseconds.
- **`lastModifiedDate`** (deprecated): the last-modified date, supported by older browsers.
- **`webkitRelativePath`**: the relative path, retained when uploading a hierarchy of folders.

### **FileList: A Collection of Files** {#filelist多個文件的集合}

`FileList` is an array-like object containing multiple `File` objects. Browsers typically provide it through a file input or drag-and-drop operation. Iterate over it to access the files.

- **Getting a FileList from `<input type="file" multiple>`**
    
    When multiple files are selected, the input's `files` property returns a `FileList` containing them all.
    
    ```tsx
    import React from "react";
    
    const FileDetails: React.FC = () => {
      const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]; // Get the first file
        if (file) {
          console.log(`Name: ${file.name}`);
          console.log(`Type: ${file.type}`);
          console.log(`Size: ${file.size} bytes`);
          console.log(`Last modified: ${new Date(file.lastModified)}`);
        }
      };
    
      return <input type="file" onChange={handleFileChange} />;
    };
    
    export default FileDetails;
    ```
    

- **Drag and drop**
    
    For drag-and-drop operations, `DataTransfer.files` returns a `FileList`.
    
    ```tsx
    import React from "react";
    
    const DragAndDrop: React.FC = () => {
      const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault(); // Prevent the default behavior
        const files = event.dataTransfer.files; // Get the FileList
        if (files) {
          Array.from(files).forEach((file) => {
            console.log(`Name: ${file.name}`);
            console.log(`Type: ${file.type}`);
            console.log(`Size: ${file.size} bytes`);
          });
        }
      };
    
      const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault(); // Required for the drop event to fire
      };
    
      return (
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          style={{
            width: "300px",
            height: "200px",
            border: "2px dashed gray",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          Drop files here
        </div>
      );
    };
    
    export default DragAndDrop;
    ```


<br/>


## **FileReader: Reading File Contents** {#filereader文件資料的解碼工具}

### **What FileReader Does** {#filereader-的角色與用途}

We've seen how `File` and `FileList` give us user-selected files, but those are still binary objects wrapping their contents. To get at those contents for an image preview, text parsing, or binary processing, one option is `FileReader`.

Think of `FileReader` as a way to open up that content. It reads local files or other `Blob` data **asynchronously**.

Common uses include:

- **Image display**: previewing an uploaded image immediately.
- **Text analysis**: reading and parsing `.txt`, `.json`, and similar files.
- **Binary processing**: converting files to Base64 for small uploads, or parsing audio and video formats.

:::tip
Why **asynchronous**? Reading can take time, especially for a large image. Asynchronous reads avoid blocking execution.
:::

### **FileReader's Three Main Parts** {#filereader-的三大基石}

- **Properties**
    
    
    | **Property** | **Description** |
    | -------------- | -------------------------------------------------------------------------------------------------------- |
    | **error** | A `DOMException` containing information about an error during reading. |
    | **result** | The data read; its format depends on the method used, such as text, Base64, or binary data. |
    | **readyState** | Reading status: `0` is Empty, `1` is Loading, and `2` is Done. |
- **Methods**
    
    
    | **Method** | **Description** |
    | ---------------------- | ---------------------------------------------------------------------------------------------- |
    | **readAsText** | Reads a `Blob` as text and stores the completed result in `result`. |
    | **readAsDataURL** | Reads a `Blob` as a Base64 data URL, commonly used for previews. |
    | **readAsBinaryString** | Reads a `Blob` as a raw binary string for lower-level processing; rarely used and deprecated in some browsers. |
    | **readAsArrayBuffer** | Reads a `Blob` as an `ArrayBuffer` for efficient binary processing. |
    | **abort** | Cancels a read, sets `readyState` to `DONE`, and triggers `onabort`. |
- **Events**
    
    `FileReader` inherits from [`EventTarget`](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget), so listeners can be registered through `addEventListener`.
    
    | **Event** | **Description** |
    | --------------- | ---------------------------------------------------------------- |
    | **onabort** | Fires when reading is aborted. |
    | **onerror** | Fires when an error occurs while reading. |
    | **onload** | Fires once when reading completes, regardless of file size. |
    | **onloadstart** | Fires when reading starts. |
    | **onprogress** | Fires as reading progresses, such as during a large-file read. |
    | **onloadend** | Fires when reading ends, whether successfully or unsuccessfully. |

### **Reading Different File Types** {#如何讀取不同類型的文件內容}

Here are a few common cases:

**1. Reading text**
Use `readAsText` to read an uploaded text file:

```tsx
const handleFileText = (file: File) => {
  const reader = new FileReader();
  reader.onload = () => {
    console.log(reader.result); // The file's text contents
  };
  reader.readAsText(file);
};
```

**2. Previewing an image**
Use `readAsDataURL` to read the image as a data URL, then assign it to an `<img>` element's `src`:

```tsx
const handleImagePreview = (file: File) => {
  const reader = new FileReader();
  reader.onload = () => {
    const img = document.createElement("img");
    img.src = reader.result as string;
    document.body.appendChild(img); // Display the image on the page
  };
  reader.readAsDataURL(file);
};
```

**3. Reading binary data**
For lower-level access, use `readAsArrayBuffer`:

```tsx
const handleBinaryData = (file: File) => {
  const reader = new FileReader();
  reader.onload = () => {
    const arrayBuffer = reader.result as ArrayBuffer;
    console.log(new Uint8Array(arrayBuffer)); // Use a Uint8Array view to process the ArrayBuffer
  };
  reader.readAsArrayBuffer(file);
};
```

### **Practical Example: Displaying File Contents or a Preview** {#實戰展示文件的內容或預覽效果}

This example previews an image or displays text immediately after a user selects a file:

```tsx
import React, { useState } from "react";

const FileReaderExample: React.FC = () => {
  const [fileContent, setFileContent] = useState<string | null>(null);
  const [fileType, setFileType] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      setFileType(file.type);

      // Choose a read method based on the file type
      if (file.type.startsWith("image/")) {
        reader.readAsDataURL(file); // Image file
        reader.onload = () => setFileContent(reader.result as string);
      } else {
        reader.readAsText(file); // Text file
        reader.onload = () => setFileContent(reader.result as string);
      }

      reader.onerror = () => {
        console.error("Failed to read the file", reader.error);
        setFileContent("Failed to read the file. Please try again.");
      };
    }
  };

  return (
    <div>
      <input type="file" onChange={handleFileChange} />
      {fileContent && fileType?.startsWith("image/") ? (
        <img src={fileContent} alt="Preview" style={{ maxWidth: "100%" }} />
      ) : (
        <pre>{fileContent}</pre>
      )}
    </div>
  );
};

export default FileReaderExample;
```


<br/>


## **ArrayBuffer: The Foundation for Binary Data** {#arraybuffer二進制資料的基礎容器}

So far, `Blob` and `FileReader` have handled higher-level tasks such as uploading files and displaying images.

But adjusting image pixels or analyzing an audio waveform requires access to the data inside the file. We need to move beyond the Blob as a whole object and work with the raw bytes. That's where `ArrayBuffer` comes in.

### **What Is an ArrayBuffer?** {#什麼是-arraybuffer}

Think of an `ArrayBuffer` as a container full of bytes. If a `Blob` is the whole file, an `ArrayBuffer` lets us work with its smallest parts through a view. It can hold raw data for images, audio, or network protocols, such as ASCII character codes or decoded RGB pixel values.

Its uses include:

- **Image processing**: changing pixels, such as converting to grayscale or inverting colors.
- **Audio processing**: analyzing waveforms, changing volume, or applying effects.
- **Decompression**: working with the bytes in compressed formats.
- **Network transfers**: handling binary data received through WebSocket.

### **ArrayBuffer Properties** {#arraybuffer-的特性}

What does an ArrayBuffer actually look like, and how do we work with it? Let's take it step by step.

**1. Fixed size by default**

You specify the initial size when you create an `ArrayBuffer`. The example below leaves out `maxByteLength`, so its size is fixed. If you set `maxByteLength` when you create the buffer, you can call `resize()` to change its size up to that limit.

```tsx
const buffer = new ArrayBuffer(16); // Create a 16-byte ArrayBuffer
console.log(buffer.byteLength); // 16
```

**2. No direct access**
We cannot access or modify its contents directly. An `ArrayBuffer` is raw memory without a specific data format, so we need a **view** to interpret it.

There are two kinds of views:

- **`TypedArray`**: works with a particular type, such as integers or floating-point values.
- **`DataView`**: allows flexible reads and writes using a custom layout.

### **TypedArray: A View for a Specific Data Type** {#typedarray二進制數據的專用窗口}

Let's start with **`TypedArray`**. If the ArrayBuffer is a box, a TypedArray opens it up and organizes its contents by type.

A `TypedArray` reads and writes an `ArrayBuffer` in a specified format. For example:

- For an image with 8-bit color channels, `Uint8Array` lets you work with one byte per channel.
- For audio waveforms, `Float32Array` is useful because audio data is commonly floating point.

**Common TypedArray types**

| Type | Element size | Description |
| -------------- | -------- | ----------------------------------- |
| `Uint8Array` | 1 byte | 8-bit unsigned integer (0 ~ 255) |
| `Int16Array` | 2 bytes | 16-bit signed integer (-32768 ~ 32767) |
| `Float32Array` | 4 bytes | 32-bit floating point |

**Example: accessing an ArrayBuffer with a TypedArray**

```tsx
const buffer = new ArrayBuffer(8); // Create an 8-byte ArrayBuffer
const uint8View = new Uint8Array(buffer); // Create a Uint8Array view
uint8View[0] = 255; // Set byte 0 to 255
console.log(uint8View); // Uint8Array(8) [ 255, 0, 0, 0, 0, 0, 0, 0 ]
```

### **DataView: A Flexible, More Advanced Option** {#dataview靈活但進階的選擇}

Where a TypedArray works with one fixed format, **`DataView`** offers more varied ways to read and write an ArrayBuffer.

It supports multiple data types and lets us control byte order: big endian or little endian. This is useful for complex binary formats, such as custom file formats and network protocols.

**Example: accessing an ArrayBuffer with DataView**

```tsx
const buffer = new ArrayBuffer(8);
const view = new DataView(buffer);

view.setInt8(0, 42); // Write integer 42 at byte 0
console.log(view.getInt8(0)); // 42

view.setFloat32(1, 3.14, true); // Write floating-point 3.14 at bytes 1 through 4
console.log(view.getFloat32(1, true)); // 3.14
```

### **Practical Examples: Images and Audio** {#實戰如何操作-arraybuffer-處理圖片與音訊}

**Example 1: inverting image pixels**
For a grayscale image, a `Uint8Array` lets us invert each pixel value:

```tsx
const invertImage = (buffer: ArrayBuffer) => {
  const pixels = new Uint8Array(buffer);
  for (let i = 0; i < pixels.length; i++) {
    pixels[i] = 255 - pixels[i]; // Invert the color
  }
  return buffer;
};
```

**Example 2: adjusting an audio waveform**
Use a `Float32Array` to change the volume of audio samples:

```tsx
const adjustVolume = (buffer: ArrayBuffer, factor: number) => {
  const audioSamples = new Float32Array(buffer);
  for (let i = 0; i < audioSamples.length; i++) {
    audioSamples[i] *= factor; // Adjust the volume
  }
  return buffer;
};
```


<br/>


## **Buffer: Binary Data in Node.js** {#buffernodejs-的二進制資料核心}

On the frontend, we use `Blob` and `ArrayBuffer`. Node.js takes a different approach because it is designed for server-side work, with an emphasis on performance and asynchronous processing. Its dedicated tool for efficient binary data handling is **Buffer**.

### **What Buffer Does** {#buffer-的定義與用途}

**`Buffer`** is Node.js's `Uint8Array` subclass for working with binary data. It adds methods for tasks like encoding strings. So what does that look like in practice?

A `Buffer` is a region of memory for temporarily storing and manipulating binary data. Its name describes that role: buffering. For example:

- A server stores incoming client data in a Buffer before processing it.
- An audio player buffers some data before playback; that data can be thought of as a buffer too.

Common uses include:

1. **Binary storage**: raw file contents, images, audio, and network request data.
2. **Conversion**: strings to binary and back, with support for several encodings.
3. **File operations**: Node.js's `fs` module uses Buffer for file reads and writes.
4. **Networking**: constructing HTTP requests and handling WebSocket data.
5. **Encryption and decryption**: algorithms such as AES and RSA work with raw binary data.

:::tip **Buffer Compared with Frontend Tools**

| **Feature** | **Buffer (Node.js)** | **ArrayBuffer** |
| -------------- | -------------------- | ------------------------------------- |
| Resizing | Fixed length when created with `Buffer.alloc()` | Resizable if created with `maxByteLength` |
| Direct data access | Supported | Requires a view (`TypedArray` or `DataView`) |
| Encoding support | Multiple character encodings built in | No direct support |
:::

### **Buffer and Character Encodings** {#buffer-與字符編碼}

Text handling brings us back to character encodings. Buffer has built-in support for several, making conversion between strings and binary data straightforward.

Common encodings include:

1. **UTF-8**: the most common encoding for multilingual text.
2. **Base64**: converts binary data to strings for transfer.
3. **Hex**: hexadecimal encoding, useful for debugging and encryption.

Specify the encoding to convert between a `Buffer` and a normal `JavaScript` string. The examples include 世界 ("world") so you can see the encoding handle characters outside ASCII:

```jsx
// Convert a string to Buffer
const buffer = Buffer.from("Hello, 世界", "utf-8");
console.log(buffer); // <Buffer 48 65 6c 6c 6f 2c 20 e4 b8 96 e7 95 8c>

// Convert Buffer back to a string
const str = buffer.toString("utf-8");
console.log(str); // Hello, 世界
```

### **Creating and Working with Buffers** {#buffer-的創建與操作}

Node.js provides several ways to create a Buffer. Choose according to the input and the task.

- **From a string**
    
    ```jsx
    const buf = Buffer.from("Hello, 世界", "utf-8");
    console.log(buf); // <Buffer 48 65 6c 6c 6f 2c 20 e4 b8 96 e7 95 8c>
    ```
    
- **From an array**
    
    ```jsx
    const buf = Buffer.from([0x48, 0x65, 0x6c, 0x6c, 0x6f]);
    console.log(buf.toString()); // Hello
    ```
    
- **Allocate a fixed-size buffer**
    
    ```jsx
    const buf = Buffer.alloc(10); // Create a 10-byte buffer initialized to 0
    buf[0] = 72; // Set the first byte
    console.log(buf.toString()); // Choose the encoding to match the data
    ```
    

### **Reading, Writing, and Converting to Strings** {#buffer-的讀寫與字串轉換}

- **Writing to a Buffer**
    
    ```jsx
    const buf = Buffer.alloc(10);
    buf.write("Hello", "utf-8");
    console.log(buf); // <Buffer 48 65 6c 6c 6f 00 00 00 00 00>
    ```
    
- **Reading a Buffer**
    
    ```jsx
    console.log(buf.toString("utf-8", 0, 5)); // Hello
    ```
    
- **Converting to JSON**
    
    A `Buffer` can also be converted directly to JSON for serialization.
    
    ```jsx
    const json = buf.toJSON();
    console.log(json); // { type: 'Buffer', data: [ 72, 101, 108, 108, 111, 0, 0, 0, 0, 0 ] }
    ```
    

### **Practical Example: A Simple Base64 Encoder and Decoder** {#實戰構建一個簡易的-base64-編碼器與解碼器}

Base64 converts binary data to strings for network transfer. Here is a simple encoder and decoder.

**Encoder**

```tsx
const encodeBase64 = (input: string): string => {
  const buffer = Buffer.from(input, "utf-8");
  return buffer.toString("base64");
};
console.log(encodeBase64("Hello, 世界")); // SGVsbG8sIOS4lueVjw==
```

**Decoder**

```jsx
const decodeBase64 = (input: string): string => {
  const buffer = Buffer.from(input, "base64");
  return buffer.toString("utf-8");
};
console.log(decodeBase64("SGVsbG8sIOS4lueVjw==")); // Hello, 世界
```


<br/>


## **Reference** {#reference}

- [ECMAScript: Fixed-length and resizable ArrayBuffers](https://tc39.es/ecma262/multipage/structured-data.html#sec-fixed-length-and-resizable-arraybuffer-objects)
- [Node.js: Buffer](https://nodejs.org/api/buffer.html)

- [**Binary Data: Blob, File, ArrayBuffer, FileReader...**](https://juejin.cn/post/7416924104039694377)
- [**Previewing Uploaded Images with Blob, File, and Web APIs**](https://jiepeng.me/2018/04/17/use-blob-and-file-web-api-create-upload-image-preview-immediately)
- [**JavaScript's Binary Family: Blob, ArrayBuffer, and Buffer**](https://cloud.tencent.com/developer/article/1556948)
- [**Who Says Frontend Developers Don't Need Binary Data?**](https://cloud.tencent.com/developer/article/1647277)
- [**@mdn - FileReader**](https://developer.mozilla.org/zh-TW/docs/Web/API/FileReader)
- [**@mdn - Blob**](https://developer.mozilla.org/zh-TW/docs/Web/API/Blob)
- [**Comparing and Using ArrayBuffer, TypedArray, and DataView**](https://juejin.cn/post/7005810137491308580#heading-7)
- [**Day 9: Node.js Buffer and Stream**](https://ithelp.ithome.com.tw/m/articles/10271443)
- [**Understanding Node.js Buffer**](https://vocus.cc/article/64fc39a4fd89780001ae6237)
- [**Node.js | Buffer**](https://morosedog.gitlab.io/nodejs-20200123-Nodejs-11/)
