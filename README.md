# Cloud Fundamentals & Deployment

MERN stack Notes application prepared for deployment on **Microsoft Azure** with **MongoDB Atlas**.

## Project Structure

```
client/          React frontend (Vite)
server/          Express API + serves built React files from public/
server/public/   Production React build output (generated)
```

## Prerequisites

- Node.js 18+
- MongoDB Atlas account
- Microsoft Azure account

---

## 1. Local Setup

### Install dependencies

```bash
npm run install-all
```

### Configure environment variables

Copy the example env file and add your MongoDB Atlas connection string:

```bash
copy server\.env.example server\.env
```

Edit `server/.env`:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/notes-app?retryWrites=true&w=majority
PORT=5000
```

### Run locally

Terminal 1 — backend:

```bash
npm run dev:server
```

Terminal 2 — frontend:

```bash
npm run dev:client
```

Open http://localhost:3000 and verify you can create, view, and delete notes.

---

## 2. MongoDB Atlas Setup

1. Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a free **M0 cluster**.
3. Create a database user (username + password).
4. Under **Network Access**, add your IP (or `0.0.0.0/0` for development).
5. Click **Connect** → **Drivers** and copy the connection string.
6. Replace `<password>` and set the database name (e.g. `notes-app`).

---

## 3. Build for Production

Build the React app into `server/public`:

```bash
npm run build
```

Test production mode locally:

```bash
npm start
```

Open http://localhost:5000 — the API and React UI are served from one server.

---

## 4. Deploy to Azure Web App

### Create the Web App

1. Go to [Azure Portal](https://portal.azure.com).
2. **Create a resource** → **Web** → **Web App**.
3. Configure:
   - **Name**: unique app name (e.g. `mern-notes-yourname`)
   - **Runtime stack**: Node 18 LTS or 20 LTS
   - **Operating System**: Linux (recommended)
   - **Pricing tier**: Free (F1) or Basic (B1)
4. Create the resource.

### Configure Deployment Center

1. Open your Web App → **Deployment Center**.
2. Choose **Local Git** or **GitHub** as the source.
3. For **Local Git**, copy the Git clone URL shown in Deployment Center.

### Deploy with Local Git

From your project folder:

```bash
git remote add azure <your-azure-git-url>
npm run build
git add .
git commit -m "Prepare MERN app for Azure deployment"
git push azure main
```

The `.deployment` file tells Azure to deploy from the `server/` folder.

### Configure Environment Variables

1. Web App → **Settings** → **Configuration** → **Application settings**.
2. Add:

| Name | Value |
|------|-------|
| `MONGODB_URI` | Your MongoDB Atlas connection string |
| `SCM_DO_BUILD_DURING_DEPLOYMENT` | `false` |

3. Save and restart the app.

### Startup Command (if needed)

Under **Configuration** → **General settings**, set:

```
npm start
```

Azure sets `PORT` automatically — do not hardcode it.

---

## 5. Test the Deployment

1. Open your app URL: `https://<app-name>.azurewebsites.net`
2. Check health: `https://<app-name>.azurewebsites.net/api/health`
3. Create a note and confirm it persists (MongoDB Atlas connectivity).
4. Refresh the page to verify data loads from the database.

---

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/health` | Server and database status |
| GET | `/api/notes` | List all notes |
| POST | `/api/notes` | Create a note |
| DELETE | `/api/notes/:id` | Delete a note |

---

## Checkpoint Checklist

- [ ] MERN app developed and tested locally
- [ ] Backend connected to MongoDB Atlas via environment variables
- [ ] React frontend built with `npm run build`
- [ ] Azure account created
- [ ] Azure Web App created
- [ ] Deployment source configured (Local Git or GitHub)
- [ ] Built frontend copied to `server/public`
- [ ] App pushed and deployed to Azure
- [ ] `MONGODB_URI` configured in Azure Application Settings
- [ ] Deployed app tested end-to-end

---

## Troubleshooting

**App shows default Azure page**
- Ensure `server/public` contains the React build before pushing.
- Verify startup command is `npm start`.

**Database connection errors**
- Confirm `MONGODB_URI` is set in Azure Configuration.
- Add Azure outbound IPs to MongoDB Atlas Network Access (or allow `0.0.0.0/0` for testing).

**502 / Application Error**
- Check **Log stream** under Monitoring in the Azure Portal.
- Ensure `package.json` and `server.js` are in the deployed `server/` folder.
