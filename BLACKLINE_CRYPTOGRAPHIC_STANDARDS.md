# BLACKLINE CRYPTOGRAPHIC STANDARDS

## 1. Purpose

This document defines approved cryptographic requirements for Blackline Digital.

Cryptographic standards definition only; no cryptographic controls are claimed as implemented.

## 2. Encryption requirements

| Requirement | Standard |
|-------------|----------|
| Encryption in transit | TLS 1.2+ for all data transmission |
| Encryption at rest | Encryption at rest for Confidential/Restricted/Highly restricted data |
| Backup encryption | Backups encrypted for Confidential/Restricted/Highly restricted data |
| Data export protection | Exported data protected per classification |

## 3. Password hashing

- Passwords must never be stored in plaintext or reversibly encrypted
- Passwords hashed using an established password-hashing algorithm (bcrypt, argon2, or scrypt) with appropriate configuration
- Secure parameters (work factor, salt length) defined per algorithm

## 4. Session token security

- Session tokens generated using cryptographically secure randomness
- Session tokens stored safely
- Session tokens protected against accidental exposure

## 5. Random token generation

- Sensitive tokens generated using cryptographically secure randomness
- Tokens stored safely
- Tokens protected against accidental exposure

## 6. Digital signatures

- Digital signatures used where applicable
- Signature verification for integrity

## 7. Integrity verification

- Integrity verification for data and code

## 8. Key management

- Secure key rotation
- Cryptographic algorithm selection (modern, maintained algorithms)
- Key separation (different keys for different purposes)
- Key lifecycle management

## 9. Prohibited practices

- Custom cryptographic algorithms prohibited
- Passwords stored in plaintext prohibited
- Passwords stored with reversible encryption prohibited
- Unmaintained cryptographic libraries prohibited

## 10. Secret storage

Actual secret storage and credential lifecycle implementation belongs to Division 09.

## 11. What is NOT done in this phase

- No cryptographic library is selected or configured
- No keys are generated or stored
- No encryption is activated

---
*Cryptographic Standards established for Phase 005*