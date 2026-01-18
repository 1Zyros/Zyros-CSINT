function analyzeHash() {
    const hash = document.getElementById('hashInput').value.trim();
    const resultsDiv = document.getElementById('hashResults');
    
    if (!hash) {
        resultsDiv.innerHTML = '<p style="color: #ff6b6b;">Please enter a file hash</p>';
        return;
    }
    
    resultsDiv.innerHTML = '<p style="color: #ff0066;">Analyzing hash through threat intelligence databases...</p>';
    
    setTimeout(() => {
        let html = '<h4 style="color: #ff3385; margin-bottom: 1rem;">Hash Analysis Resources:</h4>';
        html += '<div style="display: grid; gap: 0.75rem;">';
        
        const services = [
            { name: 'VirusTotal', url: `https://www.virustotal.com/gui/search/${hash}`, desc: 'Multi-engine malware scanner' },
            { name: 'Hybrid Analysis', url: `https://www.hybrid-analysis.com/search?query=${hash}`, desc: 'Automated malware analysis' },
            { name: 'AlienVault OTX', url: `https://otx.alienvault.com/indicator/file/${hash}`, desc: 'Threat intelligence community' },
            { name: 'MalwareBazaar', url: `https://bazaar.abuse.ch/browse.php?search=sha256:${hash}`, desc: 'Malware sample database' }
        ];
        
        services.forEach(service => {
            html += `
                <div style="padding: 1rem; background: rgba(255,0,102,0.1); border-radius: 5px; border-left: 3px solid #ff0066;">
                    <strong style="color: #ff3385;">${service.name}:</strong> ${service.desc}<br>
                    <a href="${service.url}" target="_blank" style="color: #ff0066; text-decoration: none; font-size: 0.9rem;">${service.url}</a>
                </div>
            `;
        });
        
        html += '</div>';
        html += '<p style="margin-top: 1rem; color: #a0a0a0; font-size: 0.9rem;"><em>⚠️ For security research and incident response only</em></p>';
        
        resultsDiv.innerHTML = html;
    }, 1000);
}

function scanURL() {
    const url = document.getElementById('urlInput').value.trim();
    const resultsDiv = document.getElementById('urlResults');
    
    if (!url) {
        resultsDiv.innerHTML = '<p style="color: #ff6b6b;">Please enter a URL</p>';
        return;
    }
    
    resultsDiv.innerHTML = '<p style="color: #ff0066;">Scanning URL for threats...</p>';
    
    setTimeout(() => {
        let html = '<h4 style="color: #ff3385; margin-bottom: 1rem;">URL Security Analysis:</h4>';
        html += '<div style="display: grid; gap: 0.75rem;">';
        
        const encodedURL = encodeURIComponent(url);
        const services = [
            { name: 'VirusTotal URL', url: `https://www.virustotal.com/gui/url/${btoa(url)}`, desc: 'Multi-scanner analysis' },
            { name: 'URLScan.io', url: `https://urlscan.io/search/#${encodedURL}`, desc: 'Website scanner & screenshot' },
            { name: 'Google Safe Browsing', url: `https://transparencyreport.google.com/safe-browsing/search?url=${encodedURL}`, desc: 'Google threat status' },
            { name: 'PhishTank', url: `https://www.phishtank.com/`, desc: 'Phishing verification database' }
        ];
        
        services.forEach(service => {
            html += `
                <div style="padding: 1rem; background: rgba(255,0,102,0.1); border-radius: 5px; border-left: 3px solid #ff0066;">
                    <strong style="color: #ff3385;">${service.name}:</strong> ${service.desc}<br>
                    <a href="${service.url}" target="_blank" style="color: #ff0066; text-decoration: none; font-size: 0.9rem;">Analyze URL</a>
                </div>
            `;
        });
        
        html += '</div>';
        resultsDiv.innerHTML = html;
    }, 1000);
}

function analyzeEmailHeader() {
    const headers = document.getElementById('emailHeaderInput').value.trim();
    const resultsDiv = document.getElementById('emailResults');
    
    if (!headers) {
        resultsDiv.innerHTML = '<p style="color: #ff6b6b;">Please paste email headers</p>';
        return;
    }
    
    resultsDiv.innerHTML = '<p style="color: #ff0066;">Analyzing email headers...</p>';
    
    setTimeout(() => {
        let html = '<h4 style="color: #ff3385; margin-bottom: 1rem;">Email Header Analysis Tools:</h4>';
        html += '<div style="display: grid; gap: 0.75rem;">';
        
        const tools = [
            { name: 'MXToolbox Header Analyzer', url: 'https://mxtoolbox.com/EmailHeaders.aspx', desc: 'Comprehensive header analysis' },
            { name: 'Google Admin Toolbox', url: 'https://toolbox.googleapps.com/apps/messageheader/', desc: 'Gmail header analyzer' },
            { name: 'Mail Header', url: 'https://mailheader.org/', desc: 'Simple header parser' },
            { name: 'WhatIsMyIP Email', url: 'https://www.whatismyip.com/email-header-analyzer/', desc: 'Email route tracking' }
        ];
        
        tools.forEach(tool => {
            html += `
                <div style="padding: 1rem; background: rgba(255,0,102,0.1); border-radius: 5px; border-left: 3px solid #ff0066;">
                    <strong style="color: #ff3385;">${tool.name}:</strong> ${tool.desc}<br>
                    <a href="${tool.url}" target="_blank" style="color: #ff0066; text-decoration: none; font-size: 0.9rem;">Open Tool</a>
                </div>
            `;
        });
        
        html += '</div>';
        html += '<p style="margin-top: 1rem; color: #a0a0a0; font-size: 0.9rem;"><em>Copy your headers to these tools for detailed analysis</em></p>';
        
        resultsDiv.innerHTML = html;
    }, 800);
}

function lookupCVE() {
    const cve = document.getElementById('cveInput').value.trim().toUpperCase();
    const resultsDiv = document.getElementById('cveResults');
    
    if (!cve) {
        resultsDiv.innerHTML = '<p style="color: #ff6b6b;">Please enter a CVE ID</p>';
        return;
    }
    
    if (!cve.match(/CVE-\d{4}-\d+/)) {
        resultsDiv.innerHTML = '<p style="color: #ff6b6b;">Invalid CVE format. Use CVE-YYYY-NNNN</p>';
        return;
    }
    
    resultsDiv.innerHTML = '<p style="color: #ff0066;">Looking up vulnerability information...</p>';
    
    setTimeout(() => {
        let html = '<h4 style="color: #ff3385; margin-bottom: 1rem;">CVE Information Sources:</h4>';
        html += '<div style="display: grid; gap: 0.75rem;">';
        
        const databases = [
            { name: 'NVD (NIST)', url: `https://nvd.nist.gov/vuln/detail/${cve}`, desc: 'Official CVE database' },
            { name: 'CVE.org', url: `https://cve.mitre.org/cgi-bin/cvename.cgi?name=${cve}`, desc: 'MITRE CVE details' },
            { name: 'VulnDB', url: `https://vuldb.com/?search=${cve}`, desc: 'Vulnerability database' },
            { name: 'Exploit-DB', url: `https://www.exploit-db.com/search?cve=${cve}`, desc: 'Exploit repository' }
        ];
        
        databases.forEach(db => {
            html += `
                <div style="padding: 1rem; background: rgba(255,0,102,0.1); border-radius: 5px; border-left: 3px solid #ff0066;">
                    <strong style="color: #ff3385;">${db.name}:</strong> ${db.desc}<br>
                    <a href="${db.url}" target="_blank" style="color: #ff0066; text-decoration: none; font-size: 0.9rem;">${db.url}</a>
                </div>
            `;
        });
        
        html += '</div>';
        resultsDiv.innerHTML = html;
    }, 1000);
}

function showThreatFeeds() {
    const resultsDiv = document.getElementById('threatFeedResults');
    
    resultsDiv.innerHTML = '<p style="color: #ff0066;">Loading threat intelligence feeds...</p>';
    
    setTimeout(() => {
        let html = '<h4 style="color: #ff3385; margin-bottom: 1rem;">Threat Intelligence Sources:</h4>';
        html += '<div style="display: grid; gap: 0.75rem;">';
        
        const feeds = [
            { name: 'AlienVault OTX', url: 'https://otx.alienvault.com/', desc: 'Open Threat Exchange', level: 'high' },
            { name: 'Abuse.ch', url: 'https://abuse.ch/', desc: 'Malware & botnet tracking', level: 'high' },
            { name: 'CISA Advisories', url: 'https://www.cisa.gov/news-events/cybersecurity-advisories', desc: 'US government alerts', level: 'medium' },
            { name: 'ThreatFox', url: 'https://threatfox.abuse.ch/', desc: 'IOC database', level: 'high' },
            { name: 'URLhaus', url: 'https://urlhaus.abuse.ch/', desc: 'Malicious URL feed', level: 'high' },
            { name: 'FeodoTracker', url: 'https://feodotracker.abuse.ch/', desc: 'Botnet C2 tracker', level: 'medium' }
        ];
        
        feeds.forEach(feed => {
            const levelClass = `threat-${feed.level}`;
            html += `
                <div style="padding: 1rem; background: rgba(255,0,102,0.1); border-radius: 5px; border-left: 3px solid #ff0066;">
                    <strong style="color: #ff3385;">${feed.name}</strong> 
                    <span class="${levelClass}" style="float: right;">${feed.level.toUpperCase()}</span><br>
                    <span style="color: #a0a0a0; font-size: 0.9rem;">${feed.desc}</span><br>
                    <a href="${feed.url}" target="_blank" style="color: #ff0066; text-decoration: none; font-size: 0.9rem;">Access Feed</a>
                </div>
            `;
        });
        
        html += '</div>';
        resultsDiv.innerHTML = html;
    }, 800);
}

function checkSSL() {
    const domain = document.getElementById('sslInput').value.trim();
    const resultsDiv = document.getElementById('sslResults');
    
    if (!domain) {
        resultsDiv.innerHTML = '<p style="color: #ff6b6b;">Please enter a domain name</p>';
        return;
    }
    
    resultsDiv.innerHTML = '<p style="color: #ff0066;">Analyzing SSL/TLS configuration...</p>';
    
    setTimeout(() => {
        let html = '<h4 style="color: #ff3385; margin-bottom: 1rem;">SSL/TLS Analysis Tools:</h4>';
        html += '<div style="display: grid; gap: 0.75rem;">';
        
        const tools = [
            { name: 'SSL Labs', url: `https://www.ssllabs.com/ssltest/analyze.html?d=${domain}`, desc: 'Comprehensive SSL test' },
            { name: 'Certificate Search', url: `https://crt.sh/?q=${domain}`, desc: 'Certificate transparency logs' },
            { name: 'SSL Checker', url: `https://www.sslshopper.com/ssl-checker.html#hostname=${domain}`, desc: 'SSL installation checker' },
            { name: 'Security Headers', url: `https://securityheaders.com/?q=${domain}`, desc: 'HTTP security headers scan' }
        ];
        
        tools.forEach(tool => {
            html += `
                <div style="padding: 1rem; background: rgba(255,0,102,0.1); border-radius: 5px; border-left: 3px solid #ff0066;">
                    <strong style="color: #ff3385;">${tool.name}:</strong> ${tool.desc}<br>
                    <a href="${tool.url}" target="_blank" style="color: #ff0066; text-decoration: none; font-size: 0.9rem;">Analyze Certificate</a>
                </div>
            `;
        });
        
        html += '</div>';
        resultsDiv.innerHTML = html;
    }, 1000);
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('Zyros-CSINT Platform Loaded');
    console.log('Cyber Source Intelligence tools ready for threat analysis');
});