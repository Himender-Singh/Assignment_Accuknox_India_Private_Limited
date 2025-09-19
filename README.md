# Dynamic Dashboard & Widget Management

This project is a dynamic dashboard system built as part of an assignment for Accuknox India Private Limited. It allows users to manage widgets across multiple categories dynamically using a JSON-based configuration. Users can add, remove, and search for widgets easily.

---

## Assignment Requirements Implemented

1. **Dynamic Dashboard Configuration**
   - The dashboard structure is based on JSON.
   - JSON contains multiple categories, each with its own list of widgets.
   - Example JSON:
     ```json
     {
       "categories": [
         {
           "name": "CSPM Executive Dashboard",
           "widgets": [
             { "name": "Widget 1", "text": "Random text 1" },
             { "name": "Widget 2", "text": "Random text 2" }
           ]
         },
         {
           "name": "Sales Dashboard",
           "widgets": [
             { "name": "Widget A", "text": "Random text A" }
           ]
         }
       ]
     }
     ```

2. **Add & Remove Widgets**
   - Users can dynamically add a widget to any category.
   - Widgets can be removed either by clicking the cross icon or by unchecking them from the category list.
   - Each widget contains a **name** and **text**.

3. **Search Functionality**
   - Users can search all widgets across categories via a search bar.

4. **Dynamic Categories**
   - Users can create multiple categories.
   - Widgets are associated with categories for better organization.

---

## Video Link
- https://drive.google.com/file/d/1EJkmmnWiW4ZnJR6X7j22WwiM1h_4Tgit/view?usp=drive_link

## Technologies Used

- **Frontend Framework:** React + Tailwind CSS
- **State Management:** Redux (or local state management)
- **JSON:** Used for storing categories and widgets dynamically
- **UI Components:** Custom React components, styled with Tailwind

---

## Project Structure
```
dynamic-dashboard/
│── public/
│── src/
│   │── app/
│   │   └── store.js
│   │── features/
│   │   └── dashboardSlice.js
│   │── components/
│   │   ├── Dashboard.jsx
│   │   └── AddCategoryForm.jsx
│   │   └── WidgetForm.jsx
│   │   └── WidgetList.jsx
│   │── App.js
│   │── index.js
│── package.json
```
## Usage Instructions

1. Open the dashboard in your browser.

2. Click +Add Widget to add a new widget to a selected category.

3. Enter the Widget Name and Widget Text.

4. To remove a widget, click the cross icon on the widget.

5. Use the search bar to find widgets by name across all categories.

6. Manage categories in the Add Category section.

##Notes

1. Widget content uses random text for demonstration purposes.

2. All state changes (adding/removing widgets) are handled locally.

3. The project demonstrates dynamic UI building with JSON and state management.

## How to Run Locally

1. **Clone the Repository**
   ```bash
   git clone https://github.com/Himender-Singh/Assignment_Accuknox_India_Private_Limited.git
   cd Assignment_Accuknox_India_Private_Limited
2. **Install Dependencies**
   npm install
   
3. **Start the Development Server**
   npm start
   The application will run at http://localhost:3000
