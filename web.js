// web.js - API Wrapper untuk Web to ZIP
const saveweb2zip = async function(url, options = {}) {
    try {
        if (!url) throw new Error('Url is required');
        url = url.startsWith('https://') ? url : `https://${url}`;
        
        const {
            renameAssets = false,
            saveStructure = false,
            alternativeAlgorithm = false,
            mobileVersion = false
        } = options;
        
        // Coba endpoint pertama
        try {
            const response = await fetch('https://copier.saveweb2zip.com/api/copySite', {
                method: 'POST',
                headers: {
                    'accept': '*/*',
                    'content-type': 'application/json',
                    'origin': 'https://saveweb2zip.com',
                    'referer': 'https://saveweb2zip.com/',
                    'user-agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Mobile Safari/537.36'
                },
                body: JSON.stringify({
                    url,
                    renameAssets,
                    saveStructure,
                    alternativeAlgorithm,
                    mobileVersion
                })
            });
            
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            
            const data = await response.json();
            
            // Polling untuk status
            let attempts = 0;
            const maxAttempts = 30;
            
            while (attempts < maxAttempts) {
                const statusResponse = await fetch(`https://copier.saveweb2zip.com/api/getStatus/${data.md5}`, {
                    headers: {
                        'accept': '*/*',
                        'content-type': 'application/json',
                        'origin': 'https://saveweb2zip.com',
                        'referer': 'https://saveweb2zip.com/',
                        'user-agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/137.0.0.0 Mobile Safari/537.36'
                    }
                });
                
                const process = await statusResponse.json();
                
                if (process.isFinished) {
                    return {
                        success: true,
                        url,
                        error: {
                            text: process.errorText,
                            code: process.errorCode,
                        },
                        copiedFilesAmount: process.copiedFilesAmount,
                        downloadUrl: `https://copier.saveweb2zip.com/api/downloadArchive/${process.md5}`
                    };
                }
                
                await new Promise(resolve => setTimeout(resolve, 2000));
                attempts++;
            }
            
            throw new Error('Timeout menunggu proses konversi');
            
        } catch (apiError) {
            console.warn('API pertama gagal:', apiError.message);
            
            // Coba API backup
            try {
                const backupApis = [
                    'https://api.elrayyxml.web.id/api/tools/webtozip',
                    'https://api.nekolabs.web.id/tools/web2zip'
                ];
                
                for (const apiUrl of backupApis) {
                    try {
                        const response = await fetch(`${apiUrl}?url=${encodeURIComponent(url)}`, {
                            method: 'GET',
                            headers: {
                                'accept': '*/*',
                                'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
                            }
                        });
                        
                        if (response.ok) {
                            const data = await response.json();
                            if (data && data.downloadUrl) {
                                return {
                                    success: true,
                                    url,
                                    downloadUrl: data.downloadUrl,
                                    copiedFilesAmount: data.files || 1,
                                    fallback: true
                                };
                            }
                        }
                    } catch (backupError) {
                        console.warn(`API backup ${apiUrl} gagal:`, backupError.message);
                        continue;
                    }
                }
                
                throw new Error('Semua API gagal');
                
            } catch (backupError) {
                throw new Error(`Gagal mengonversi: ${apiError.message}, ${backupError.message}`);
            }
        }
        
    } catch (error) {
        console.error('Error in saveweb2zip:', error);
        throw error;
    }
};

// Export untuk penggunaan di browser
if (typeof window !== 'undefined') {
    window.saveweb2zip = saveweb2zip;
}