# GitHub Setup for CropGuard Edge AI

This section explains how to initialize a Git repository and push the project to GitHub.

## Initialize the repository

```powershell
cd "c:\Users\sanjai\edge ai"
git init
git add .
git commit -m "Initialize CropGuard Edge AI project with documentation"
```

## Add a GitHub remote

Create a repository on GitHub, then connect it:

```powershell
git remote add origin https://github.com/<your-username>/<your-repo>.git
```

## Push to GitHub

```powershell
git branch -M main
git push -u origin main
```

## Notes

- Keep `.env` files private and do not commit them.
- Use `backend/.env.example` as a template for environment variables.
