# Strapi Travel Frontend

This is the React frontend for the Strapi Travel application. It allows managing travel packages, tenant details, and homepage components (Testimonials, FAQs).

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/)
- A running instance of the Strapi Backend/API.

## Setup

1.  **Install Dependencies**

    ```bash
    npm install
    ```

2.  **Environment Configuration**

    Copy the example environment file to create your local `.env` file:

    ```bash
    cp .env.examples .env
    # OR on Windows Command Prompt
    copy .env.examples .env
    ```

    Open `.env` and verify the configuration:

    ```env
    VITE_API_URL=http://localhost:3000   # URL of your Backend Proxy/API
    VITE_STRAPI_URL=http://localhost:1337 # URL of your Strapi CMS
    ```

    Change these values if your backend serves are running on different ports or hosts.

## Running the Application

1.  **Start the Backend**

    Ensure your Strapi CMS and Node.js backend proxy are running.

2.  **Start the Frontend**

    Run the development server:

    ```bash
    npm run dev
    ```

3.  **Access the Application**

    Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`).

## Features

- **Manage Page**: Manage tenant details (`/manage`).
    - **Detail Tab**: Update site title, colors, and banner.
    - **Packages Tab**: Add, edit, and delete travel packages.
    - **Components Tab**: Manage "Testimonials" and "FAQs" sections.
        - Add sections if missing.
        - Add/Edit/Delete individual items.
        - Remove sections completely.
