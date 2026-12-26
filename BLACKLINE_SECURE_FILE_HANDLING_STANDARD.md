# BLACKLINE SECURE FILE HANDLING STANDARD

## 1. Purpose

This document establishes secure file-processing requirements for Blackline Digital.

File handling standard definition only; no file processing service is claimed as implemented.

## 2. File handling requirements

| Requirement | Description |
|-------------|-------------|
| File size limits | Maximum file size enforced |
| Allowed file types | Only allowed file types accepted |
| Content-type verification | Content type verified, not just extension |
| File signature inspection | File signatures inspected |
| Filename sanitisation | Filenames sanitised |
| Path traversal prevention | Path traversal prevented |
| Malware scanning integration | Malware scanning integration points |
| Quarantine workflows | Quarantine workflows defined |
| Safe archive extraction | Archives extracted safely |
| Safe document parsing | Documents parsed safely |
| Metadata handling | Metadata handled securely |
| Storage isolation | File storage isolated |
| Access-controlled downloads | Downloads access-controlled |
| Expiring file access links | Access links expire |
| File integrity verification | File integrity verified |
| Upload audit events | Uploads audited |

## 3. File security rules

- Do not execute uploaded files automatically
- Do not assume a file is safe because its extension or declared MIME type appears valid
- Uploaded files are scanned for malware
- File access is access-controlled

## 4. What is NOT done in this phase

- No file processing service is deployed
- No malware scanner is activated
- No file storage is provisioned

---
*Secure File Handling Standard established for Phase 005*