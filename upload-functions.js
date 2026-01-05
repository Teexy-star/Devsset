// File upload and management
class AssetManager {
    constructor() {
        this.maxFileSize = 50 * 1024 * 1024; // 50MB limit
    }
    
    async uploadFile(file, assetId) {
        return new Promise((resolve, reject) => {
            if (file.size > this.maxFileSize) {
                reject('File size exceeds 50MB limit');
                return;
            }
            
            const reader = new FileReader();
            
            reader.onload = function(e) {
                // In a real app, this would upload to a server
                // For now, we'll store in localStorage (base64)
                const files = JSON.parse(localStorage.getItem('assetFiles')) || {};
                files[assetId] = {
                    name: file.name,
                    type: file.type,
                    size: file.size,
                    data: e.target.result,
                    uploaded: new Date().toISOString()
                };
                
                localStorage.setItem('assetFiles', JSON.stringify(files));
                resolve({
                    success: true,
                    assetId: assetId,
                    filename: file.name
                });
            };
            
            reader.onerror = () => reject('Failed to read file');
            reader.readAsDataURL(file);
        });
    }
    
    getAssetFiles() {
        return JSON.parse(localStorage.getItem('assetFiles')) || {};
    }
    
    downloadAsset(assetId) {
        const files = this.getAssetFiles();
        const fileData = files[assetId];
        
        if (!fileData) {
            alert('File not found');
            return;
        }
        
        // Create download link
        const link = document.createElement('a');
        link.href = fileData.data;
        link.download = fileData.name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Update download count
        this.updateDownloadCount(assetId);
    }
    
    updateDownloadCount(assetId) {
        let allAssets = JSON.parse(localStorage.getItem('allAssets')) || [];
        let myAssets = JSON.parse(localStorage.getItem('myAssets')) || [];
        
        allAssets = allAssets.map(asset => {
            if (asset.id === assetId) {
                asset.downloads = (asset.downloads || 0) + 1;
            }
            return asset;
        });
        
        myAssets = myAssets.map(asset => {
            if (asset.id === assetId) {
                asset.downloads = (asset.downloads || 0) + 1;
            }
            return asset;
        });
        
        localStorage.setItem('allAssets', JSON.stringify(allAssets));
        localStorage.setItem('myAssets', JSON.stringify(myAssets));
    }
}

// Initialize asset manager
const assetManager = new AssetManager();