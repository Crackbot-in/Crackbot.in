// The log interns are asked to analyse on /join/. We wrote it; nothing in it is real.
// Addresses come from the ranges reserved for documentation (RFC 5737).
export const SAMPLE_LOG = `203.0.113.90 [14/Nov/2026:01:52:31 +0530] "GET /index.php HTTP/1.1" 200 8421 "Mozilla/5.0"
198.51.100.23 [14/Nov/2026:01:58:07 +0530] "GET /wp-login.php HTTP/1.1" 404 196 "python-requests/2.32.3"
198.51.100.23 [14/Nov/2026:01:58:40 +0530] "GET /notices/view.php?id=12 HTTP/1.1" 200 5120 "python-requests/2.32.3"
198.51.100.23 [14/Nov/2026:01:58:42 +0530] "GET /notices/view.php?id=12%27 HTTP/1.1" 500 612 "python-requests/2.32.3"
198.51.100.23 [14/Nov/2026:01:58:45 +0530] "GET /notices/view.php?id=12%20AND%201=1 HTTP/1.1" 200 5120 "python-requests/2.32.3"
198.51.100.23 [14/Nov/2026:01:58:46 +0530] "GET /notices/view.php?id=12%20AND%201=2 HTTP/1.1" 200 1874 "python-requests/2.32.3"
203.0.113.90 [14/Nov/2026:02:03:12 +0530] "GET /notices/view.php?id=9 HTTP/1.1" 200 4977 "Mozilla/5.0"
198.51.100.23 [14/Nov/2026:02:21:18 +0530] "POST /admin/login.php HTTP/1.1" 302 0 "Mozilla/5.0"
198.51.100.23 [14/Nov/2026:02:21:19 +0530] "GET /admin/index.php HTTP/1.1" 200 6033 "Mozilla/5.0"
198.51.100.23 [14/Nov/2026:02:23:54 +0530] "POST /admin/upload.php HTTP/1.1" 200 148 "Mozilla/5.0"
198.51.100.23 [14/Nov/2026:02:24:10 +0530] "GET /uploads/notice.pdf.php?c=id HTTP/1.1" 200 54 "Mozilla/5.0"
192.0.2.61 [14/Nov/2026:04:40:02 +0530] "GET /uploads/notice.pdf.php?c=cat%20../config.php HTTP/1.1" 200 731 "curl/8.5.0"
`;
