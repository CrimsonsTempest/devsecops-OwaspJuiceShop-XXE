| Entry point | Metode/Param | Aset terkait | Dugaan risiko (OWASP) |
|---|---|---|---|
| `/rest/user/login` | POST email,password | kredensial/sesi | A03 Injection, A07 Auth |
|`/api/Users/`	| POST email, password (non-hashed), securityAnswer, securityQuestion	| Akun Pengguna, Kredensial	| A02 Cryptographic Failures, A07 Auth|
|`/api/SecurityQuestions/`	|GET	|Mekanisme Keamanan / Pemulihan|	A07 Auth|
| `/api/SecurityAnswers/`	| POST SecurityQuestionId, UserId, answer	| Data Pemulihan Akun	| A01 Broken Access Control (IDOR), A07 Auth | 
|`/rest/admin/application-configuration`	|GET	| Konfigurasi Sistem (Admin)	| A01 Broken Access Control (BFLA), A05 Misconfiguration|
|`/api/Challenges/`	| GET name	| Data Sistem / Skor	| A01 Broken Access Control, A05 Misconfiguration|
| `/rest/products/search` | GET `q` | data produk | A03 Injection/XSS |
|`/api/Products/{id}`|	GET d	|Data Produk	|A03 Injection, A01 Broken Access Control|
|`/api/Quantitys/`	|GET	|Data Stok / Inventaris	|A01 Broken Access Control, A03 Injection|
|`/rest/products/{id}/reviews`|	GET	|Ulasan Produk	|A03 Injection (XSS)|
| `/profile` |upload | POST file | penyimpanan | A05/A08 |
|`/rest/user/whoami`|GET fields|Sesi, Data Pengguna (Email)|A01 Broken Access Control, A03 Injection|
|`/rest/basket/{id}`|GET|Keranjang Belanja Pengguna|A01 Broken Access Control (IDOR/BOLA)|
|`/api/BasketItems/`|GET| Detail Item Keranjang|A01 Broken Access Control (IDOR/BOLA)|
|`/api/Addresss/` |POST city, country, fullName, mobileNum, dll| Data Pribadi Pengguna (PII)|A01 Broken Access Control, A03 Injection|
|`/api/Addresss/{id}`|GET|Data Pribadi Pengguna|A01 Broken Access Control (IDOR/BOLA)|
|`/api/Deliverys`|GET|Opsi Logistik / Pengiriman|A01 Broken Access Control|
|`/rest/wallet/balance`|GET| Saldo Keuangan / Dompet Digital|A01 Broken Access Control (IDOR)|
|`/api/Cards`|GET| Data Finansial (Kartu)| A01 Broken Access Control (IDOR), A02 Cryptographic Failures|
|`/api/Cards/`| POST |fullName, expYear, expMonth, cardNumData | Finansial (Kartu)| A01 Broken Access Control, A02 Cryptographic Failures|
|`/rest/basket/{id}/checkout`| POST| orderDetails, addressId, deliveryMethodId, paymentId|Transaksi Finansial|A01 Broken Access Control (IDOR), A08 Data Integrity|
|`/rest/track-order/{id}`|GET| Informasi & Status Pesanan| A01 Broken Access Control (IDOR)|
| … | … | … | … |


diagram

![alt text](attack-surface-diagram.png)