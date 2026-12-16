# LearnTrace

LearnTrace is a student learning web application built with Spring Boot. The login page supports student account creation and login, and the dashboard shows saved learning progress.

## Run locally on Windows

Requirements: Java 17 or later and PowerShell. Maven is included through the Maven Wrapper.

1. Extract the project ZIP into a folder.
2. Open PowerShell in the extracted `LearnTrace` folder.
3. If PowerShell blocks the script, allow scripts for this terminal only:

   ```powershell
   Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
   ```

4. Start LearnTrace:

   ```powershell
   .\run-local.ps1
   ```

5. Wait for `Started BackendApplication`, keep the terminal open, then visit <http://localhost:8080/>.
6. Select **Join LearnTrace** or open <http://localhost:8080/login.html?mode=register> to create an account.

Local accounts are stored in `data\learntrace.mv.db` and remain available after restarting the application. Do not delete this file if you want to keep local data. The `data` folder is excluded from Git.

## Run the tests

```powershell
.\mvnw.cmd test
```

Tests use a temporary in-memory database and do not change local account data.

## Use MySQL

Local development uses the persistent H2 file database by default, so no MySQL password is needed. To use MySQL instead, set the `mysql` Spring profile and configure `MYSQLHOST`, `MYSQLPORT`, `MYSQLDATABASE`, `MYSQLUSER`, and `MYSQLPASSWORD` (or `LEARNTRACE_DB_USERNAME` and `LEARNTRACE_DB_PASSWORD`).

Railway is configured to start with the `mysql` profile. Set those database variables in the Railway service before deploying.

## Free demo deployment with Render and Supabase

This option keeps the application on Render's free web-service plan and stores accounts in Supabase's free PostgreSQL database. Free services can sleep when idle, and Supabase may pause a project after inactivity. Check both providers' current limits before starting.

1. Create a Supabase project and open **Connect**. Choose **Session pooler** and note its host, port, database, and username. Keep the database password private.
2. In Render, create a **Web Service** from this GitHub repository. The repository's `Dockerfile` builds the Java app. Select the **Free** instance type.
3. In the Render service's **Environment** settings, add:
   - `SPRING_PROFILES_ACTIVE` = `postgres`
   - `DATABASE_URL` = `jdbc:postgresql://HOST:PORT/DATABASE?sslmode=require` (replace the uppercase parts with Supabase's Session pooler values)
   - `DATABASE_USERNAME` = the pooler username
   - `DATABASE_PASSWORD` = the Supabase database password
4. Deploy and check the service's `/api/hello` health endpoint.

Only enter the database password in Render's environment settings, never in GitHub or chat. Free-tier services may sleep or pause; this setup is intended for a demo, not guaranteed always-on hosting.

## Push to GitHub from the terminal

Install Git for Windows if `git --version` is not recognized. Create a **new empty repository** at <https://github.com/new>; do not initialize it with a README, license, or `.gitignore`.

In PowerShell, from the extracted project folder, replace `YOUR_USERNAME` and `YOUR_REPOSITORY` with your GitHub details:

```powershell
git init
git add .
git commit -m "Initial LearnTrace application"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

GitHub may open a browser sign-in window. Never add database passwords, access tokens, or the local `data` folder to Git.
