// Get the project form and project list
const projectForm = document.getElementById("projectForm");
const projectList = document.getElementById("projectList");

// Load previously saved projects
let projects = getData("mcaProjects");

// Display projects on the website
function displayProjects() {

    projectList.innerHTML = "";

    if (projects.length === 0) {
        projectList.textContent = "No projects added yet.";
        return;
    }

    projects.forEach(function(project) {

        const card = document.createElement("div");
        card.className = "card";

        const name = document.createElement("h3");
        name.textContent = project.name;

        const description = document.createElement("p");
        description.textContent = project.description;

        const technology = document.createElement("p");
        technology.textContent =
            "Technologies: " + project.technology;

        // Edit button
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", function() {

            const newName = prompt("Enter new project name:", project.name);

            if (newName === null || newName.trim() === "") return;

            const newDescription = prompt(
                "Enter new description:", project.description
            );

            if (newDescription === null || newDescription.trim() === "") return;

            const newTechnology = prompt(
                "Enter new technologies:", project.technology
            );

            if (newTechnology === null || newTechnology.trim() === "") return;

            project.name = newName.trim();
            project.description = newDescription.trim();
            project.technology = newTechnology.trim();

            saveData("mcaProjects", projects);
            displayProjects();
        });

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {

            projects = projects.filter(function(item) {
                return item.id !== project.id;
            });

            saveData("mcaProjects", projects);
            displayProjects();
        });

        card.appendChild(name);
        card.appendChild(description);
        card.appendChild(technology);
        card.appendChild(editButton);
        card.appendChild(deleteButton);

        projectList.appendChild(card);
    });
}
// Add new project
projectForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("projectName").value;
    const description = document.getElementById("projectDescription").value;
    const technology = document.getElementById("projectTechnology").value;

    const newProject = {
        id: Date.now(),
        name: name,
        description: description,
        technology: technology
    };

    // Add project to array
    projects.push(newProject);

    // Save projects
    saveData("mcaProjects", projects);

    // Display updated projects
    displayProjects();

    // Clear form
    projectForm.reset();

});

// Show saved projects when page opens
displayProjects();

// TECHNICAL REPORT UPLOAD

const reportForm = document.getElementById("reportForm");
const reportList = document.getElementById("reportList");

// Display uploaded reports
async function displayReports() {

    try {

        const reports = await getAllReports();

        reportList.innerHTML = "";

        if (reports.length === 0) {
            reportList.textContent = "No technical reports uploaded yet.";
            return;
        }

        reports.forEach(function(report) {

            const card = document.createElement("div");
            card.className = "card";

            const title = document.createElement("h3");
            title.textContent = report.title;

            const fileName = document.createElement("p");
            fileName.textContent = report.fileName;

            // Create preview URL
            const fileURL = URL.createObjectURL(report.file);

            // Preview PDF
            const preview = document.createElement("a");
            preview.href = fileURL;
            preview.target = "_blank";
            preview.textContent = "View PDF";
            preview.className = "btn";

            // Download PDF
            const download = document.createElement("a");
            download.href = fileURL;
            download.download = report.fileName;
            download.textContent = "Download";
            download.className = "btn";

            // Delete report
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";

            deleteButton.addEventListener("click", async function() {

                const confirmDelete = confirm("Delete this report?");

                if (confirmDelete) {
                    await deleteReport(report.id);
                    displayReports();
                }

            });

            card.appendChild(title);
            card.appendChild(fileName);
            card.appendChild(preview);
            card.appendChild(download);
            card.appendChild(deleteButton);

            reportList.appendChild(card);

        });

    } catch (error) {
        console.error("Error loading reports:", error);
        reportList.textContent = "Unable to load reports.";
    }
}

// Upload report when form is submitted
if (reportForm) {

    reportForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const title = document.getElementById("reportTitle").value.trim();
        const file = document.getElementById("reportFile").files[0];

        if (!file || file.type !== "application/pdf") {
            alert("Please select a PDF file.");
            return;
        }

        try {

            const newReport = {
                id: Date.now(),
                title: title,
                fileName: file.name,
                file: file
            };

            await saveReport(newReport);

            alert("Report uploaded successfully!");

            reportForm.reset();

            displayReports();

        } catch (error) {

            console.error("Upload error:", error);
            alert("Unable to upload report. Please try again.");

        }

    });

}

// Load reports when page opens
displayReports();



// MCA HTML Assignments (Q1-Q136)
const assignmentItems = [
  {
    "number": 1,
    "title": "Student Information Table",
    "file": "Q1_Student_Information_Table.html"
  },
  {
    "number": 2,
    "title": "Semester Subjects Table",
    "file": "Q2_Semester_Subjects_Table.html"
  },
  {
    "number": 3,
    "title": "Department Student Details",
    "file": "Q3_Department_Student_Details.html"
  },
  {
    "number": 4,
    "title": "Class Time Table",
    "file": "Q4_Class_Time_Table.html"
  },
  {
    "number": 5,
    "title": "Students Grouped By Department",
    "file": "Q5_Students_Grouped_By_Department.html"
  },
  {
    "number": 6,
    "title": "Student Semester Marks",
    "file": "Q6_Student_Semester_Marks.html"
  },
  {
    "number": 7,
    "title": "Table With Hyperlinks",
    "file": "Q7_Table_With_Hyperlinks.html"
  },
  {
    "number": 8,
    "title": "Patient Details Table",
    "file": "Q8_Patient_Details_Table.html"
  },
  {
    "number": 9,
    "title": "Nested Tables",
    "file": "Q9_Nested_Tables.html"
  },
  {
    "number": 10,
    "title": "Nested Table Inside Table",
    "file": "Q10_Nested_Table_Inside_Table.html"
  },
  {
    "number": 11,
    "title": "Table Inside Table",
    "file": "Q11_Table_Inside_Table.html"
  },
  {
    "number": 12,
    "title": "Environment Setup",
    "file": "Q12_Environment_Setup.html"
  },
  {
    "number": 13,
    "title": "HTML Basics",
    "file": "Q13_HTML_Basics.html"
  },
  {
    "number": 14,
    "title": "Text Formatting",
    "file": "Q14_Text_Formatting.html"
  },
  {
    "number": 15,
    "title": "Course Curriculum Lists",
    "file": "Q15_Course_Curriculum_Lists.html"
  },
  {
    "number": 16,
    "title": "Hyperlinks",
    "file": "Q16_Hyperlinks.html"
  },
  {
    "number": 17,
    "title": "Images Gallery",
    "file": "Q17_Images_Gallery.html"
  },
  {
    "number": 18,
    "title": "Student Marksheet Timetable Fee Receipt",
    "file": "Q18_Student_Marksheet_Timetable_Fee_Receipt.html"
  },
  {
    "number": 19,
    "title": "Multimedia",
    "file": "Q19_Multimedia.html"
  },
  {
    "number": 20,
    "title": "Student Registration Form",
    "file": "Q20_Student_Registration_Form.html"
  },
  {
    "number": 21,
    "title": "Online Admission Form",
    "file": "Q21_Online_Admission_Form.html"
  },
  {
    "number": 22,
    "title": "Semantic HTML",
    "file": "Q22_Semantic_HTML.html"
  },
  {
    "number": 23,
    "title": "HTML5 Elements",
    "file": "Q23_HTML5_Elements.html"
  },
  {
    "number": 24,
    "title": "Iframes",
    "file": "Q24_Iframes.html"
  },
  {
    "number": 25,
    "title": "HTML Entities Emojis Symbols",
    "file": "Q25_HTML_Entities_Emojis_Symbols.html"
  },
  {
    "number": 26,
    "title": "Meta Tags SEO",
    "file": "Q26_Meta_Tags_SEO.html"
  },
  {
    "number": 27,
    "title": "Personal Portfolio",
    "file": "Q27_Personal_Portfolio.html"
  },
  {
    "number": 28,
    "title": "College Home",
    "file": "Q28_College_Home.html"
  },
  {
    "number": 29,
    "title": "College About",
    "file": "Q29_College_About.html"
  },
  {
    "number": 30,
    "title": "College Courses",
    "file": "Q30_College_Courses.html"
  },
  {
    "number": 31,
    "title": "College Contact",
    "file": "Q31_College_Contact.html"
  },
  {
    "number": 32,
    "title": "Ecommerce Product Catalogue",
    "file": "Q32_Ecommerce_Product_Catalogue.html"
  },
  {
    "number": 33,
    "title": "Hospital Home",
    "file": "Q33_Hospital_Home.html"
  },
  {
    "number": 34,
    "title": "Hospital About",
    "file": "Q34_Hospital_About.html"
  },
  {
    "number": 35,
    "title": "Hospital Services",
    "file": "Q35_Hospital_Services.html"
  },
  {
    "number": 36,
    "title": "Hospital Contact",
    "file": "Q36_Hospital_Contact.html"
  },
  {
    "number": 37,
    "title": "Username Input",
    "file": "Q37_Username_Input.html"
  },
  {
    "number": 38,
    "title": "Password Input",
    "file": "Q38_Password_Input.html"
  },
  {
    "number": 39,
    "title": "First Last Name",
    "file": "Q39_First_Last_Name.html"
  },
  {
    "number": 40,
    "title": "Submit Button",
    "file": "Q40_Submit_Button.html"
  },
  {
    "number": 41,
    "title": "Reset Button",
    "file": "Q41_Reset_Button.html"
  },
  {
    "number": 42,
    "title": "Gender Radio Buttons",
    "file": "Q42_Gender_Radio_Buttons.html"
  },
  {
    "number": 43,
    "title": "Hobbies Checkboxes",
    "file": "Q43_Hobbies_Checkboxes.html"
  },
  {
    "number": 44,
    "title": "Profile Picture Upload",
    "file": "Q44_Profile_Picture_Upload.html"
  },
  {
    "number": 45,
    "title": "Label Input",
    "file": "Q45_Label_Input.html"
  },
  {
    "number": 46,
    "title": "Country Dropdown",
    "file": "Q46_Country_Dropdown.html"
  },
  {
    "number": 48,
    "title": "Click Me Button",
    "file": "Q48_Click_Me_Button.html"
  },
  {
    "number": 49,
    "title": "Required Name Input",
    "file": "Q49_Required_Name_Input.html"
  },
  {
    "number": 50,
    "title": "Email Validation",
    "file": "Q50_Email_Validation.html"
  },
  {
    "number": 51,
    "title": "Age Number Input",
    "file": "Q51_Age_Number_Input.html"
  },
  {
    "number": 52,
    "title": "Birthdate Date Picker",
    "file": "Q52_Birthdate_Date_Picker.html"
  },
  {
    "number": 53,
    "title": "Appointment Time",
    "file": "Q53_Appointment_Time.html"
  },
  {
    "number": 54,
    "title": "Colour Picker",
    "file": "Q54_Colour_Picker.html"
  },
  {
    "number": 55,
    "title": "Volume Range",
    "file": "Q55_Volume_Range.html"
  },
  {
    "number": 56,
    "title": "Fieldset Personal Details",
    "file": "Q56_Fieldset_Personal_Details.html"
  },
  {
    "number": 57,
    "title": "Login Form",
    "file": "Q57_Login_Form.html"
  },
  {
    "number": 58,
    "title": "Contact Form",
    "file": "Q58_Contact_Form.html"
  },
  {
    "number": 59,
    "title": "Payment Method",
    "file": "Q59_Payment_Method.html"
  },
  {
    "number": 60,
    "title": "Language Selection",
    "file": "Q60_Language_Selection.html"
  },
  {
    "number": 61,
    "title": "Age Limit",
    "file": "Q61_Age_Limit.html"
  },
  {
    "number": 62,
    "title": "Phone Number Validation",
    "file": "Q62_Phone_Number_Validation.html"
  },
  {
    "number": 63,
    "title": "PDF File Upload",
    "file": "Q63_PDF_File_Upload.html"
  },
  {
    "number": 64,
    "title": "Profession Dropdown",
    "file": "Q64_Profession_Dropdown.html"
  },
  {
    "number": 65,
    "title": "Terms Conditions",
    "file": "Q65_Terms_Conditions.html"
  },
  {
    "number": 66,
    "title": "Address Fieldset",
    "file": "Q66_Address_Fieldset.html"
  },
  {
    "number": 67,
    "title": "Email Format Validation",
    "file": "Q67_Email_Format_Validation.html"
  },
  {
    "number": 68,
    "title": "Placeholder Attributes",
    "file": "Q68_Placeholder_Attributes.html"
  },
  {
    "number": 69,
    "title": "Confirm Password",
    "file": "Q69_Confirm_Password.html"
  },
  {
    "number": 70,
    "title": "Form Reset",
    "file": "Q70_Form_Reset.html"
  },
  {
    "number": 71,
    "title": "Newsletter Signup",
    "file": "Q71_Newsletter_Signup.html"
  },
  {
    "number": 72,
    "title": "Disabled Input",
    "file": "Q72_Disabled_Input.html"
  },
  {
    "number": 73,
    "title": "Hidden Input",
    "file": "Q73_Hidden_Input.html"
  },
  {
    "number": 74,
    "title": "Rating Range",
    "file": "Q74_Rating_Range.html"
  },
  {
    "number": 75,
    "title": "Background Colour Picker",
    "file": "Q75_Background_Colour_Picker.html"
  },
  {
    "number": 76,
    "title": "Tel Input",
    "file": "Q76_Tel_Input.html"
  },
  {
    "number": 77,
    "title": "Registration Form Validation",
    "file": "Q77_Registration_Form_Validation.html"
  },
  {
    "number": 78,
    "title": "Password Pattern",
    "file": "Q78_Password_Pattern.html"
  },
  {
    "number": 79,
    "title": "Multi Step Form",
    "file": "Q79_Multi_Step_Form.html"
  },
  {
    "number": 80,
    "title": "Survey Form",
    "file": "Q80_Survey_Form.html"
  },
  {
    "number": 81,
    "title": "Job Application Form",
    "file": "Q81_Job_Application_Form.html"
  },
  {
    "number": 82,
    "title": "Required Fields Form",
    "file": "Q82_Required_Fields_Form.html"
  },
  {
    "number": 83,
    "title": "ARIA Accessibility Form",
    "file": "Q83_ARIA_Accessibility_Form.html"
  },
  {
    "number": 84,
    "title": "Booking Date Form",
    "file": "Q84_Booking_Date_Form.html"
  },
  {
    "number": 85,
    "title": "Profile Settings",
    "file": "Q85_Profile_Settings.html"
  },
  {
    "number": 86,
    "title": "Feedback Star Rating",
    "file": "Q86_Feedback_Star_Rating.html"
  },
  {
    "number": 87,
    "title": "Header Footer",
    "file": "Q87_Header_Footer.html"
  },
  {
    "number": 88,
    "title": "Website Title Header",
    "file": "Q88_Website_Title_Header.html"
  },
  {
    "number": 89,
    "title": "Navigation Links",
    "file": "Q89_Navigation_Links.html"
  },
  {
    "number": 90,
    "title": "Main Paragraph",
    "file": "Q90_Main_Paragraph.html"
  },
  {
    "number": 91,
    "title": "Two Sections",
    "file": "Q91_Two_Sections.html"
  },
  {
    "number": 92,
    "title": "Blog Article",
    "file": "Q92_Blog_Article.html"
  },
  {
    "number": 93,
    "title": "Aside Related Links",
    "file": "Q93_Aside_Related_Links.html"
  },
  {
    "number": 94,
    "title": "Figure Figcaption (1)",
    "file": "Q94_Figure_Figcaption (1).html"
  },
  {
    "number": 94,
    "title": "Figure Figcaption",
    "file": "Q94_Figure_Figcaption.html"
  },
  {
    "number": 95,
    "title": "Time Event",
    "file": "Q95_Time_Event.html"
  },
  {
    "number": 96,
    "title": "Address Contact",
    "file": "Q96_Address_Contact.html"
  },
  {
    "number": 97,
    "title": "Header Main Footer",
    "file": "Q97_Header_Main_Footer.html"
  },
  {
    "number": 98,
    "title": "Horizontal Navigation",
    "file": "Q98_Horizontal_Navigation.html"
  },
  {
    "number": 99,
    "title": "Article Publication Date",
    "file": "Q99_Article_Publication_Date.html"
  },
  {
    "number": 100,
    "title": "Simple Blog",
    "file": "Q100_Simple_Blog.html"
  },
  {
    "number": 101,
    "title": "Two Images Captions",
    "file": "Q101_Two_Images_Captions.html"
  },
  {
    "number": 102,
    "title": "Developer Email",
    "file": "Q102_Developer_Email.html"
  },
  {
    "number": 103,
    "title": "SVG Rectangle",
    "file": "Q103_SVG_Rectangle.html"
  },
  {
    "number": 104,
    "title": "SVG Circle",
    "file": "Q104_SVG_Circle.html"
  },
  {
    "number": 105,
    "title": "SVG Line",
    "file": "Q105_SVG_Line.html"
  },
  {
    "number": 106,
    "title": "Canvas Border",
    "file": "Q106_Canvas_Border.html"
  },
  {
    "number": 107,
    "title": "Semantic Layout",
    "file": "Q107_Semantic_Layout.html"
  },
  {
    "number": 108,
    "title": "Multiple Sections",
    "file": "Q108_Multiple_Sections.html"
  },
  {
    "number": 109,
    "title": "Blog Author Info",
    "file": "Q109_Blog_Author_Info.html"
  },
  {
    "number": 110,
    "title": "Header Navigation Footer",
    "file": "Q110_Header_Navigation_Footer.html"
  },
  {
    "number": 111,
    "title": "Two Blog Posts",
    "file": "Q111_Two_Blog_Posts.html"
  },
  {
    "number": 112,
    "title": "Related Articles",
    "file": "Q112_Related_Articles.html"
  },
  {
    "number": 113,
    "title": "Image Title Figure",
    "file": "Q113_Image_Title_Figure.html"
  },
  {
    "number": 114,
    "title": "Event Date Time",
    "file": "Q114_Event_Date_Time.html"
  },
  {
    "number": 115,
    "title": "Company Contact",
    "file": "Q115_Company_Contact.html"
  },
  {
    "number": 116,
    "title": "Magazine Layout",
    "file": "Q116_Magazine_Layout.html"
  },
  {
    "number": 117,
    "title": "Blue SVG Rectangle",
    "file": "Q117_Blue_SVG_Rectangle.html"
  },
  {
    "number": 118,
    "title": "SVG Circle Rectangle",
    "file": "Q118_SVG_Circle_Rectangle.html"
  },
  {
    "number": 119,
    "title": "SVG Triangle",
    "file": "Q119_SVG_Triangle.html"
  },
  {
    "number": 120,
    "title": "SVG Line Two Circles",
    "file": "Q120_SVG_Line_Two_Circles.html"
  },
  {
    "number": 121,
    "title": "Canvas Red Rectangle",
    "file": "Q121_Canvas_Red_Rectangle.html"
  },
  {
    "number": 122,
    "title": "Canvas Diagonal Line",
    "file": "Q122_Canvas_Diagonal_Line.html"
  },
  {
    "number": 123,
    "title": "Canvas Blue Circle",
    "file": "Q123_Canvas_Blue_Circle.html"
  },
  {
    "number": 124,
    "title": "Canvas Multiple Shapes",
    "file": "Q124_Canvas_Multiple_Shapes.html"
  },
  {
    "number": 125,
    "title": "SVG Green Ellipse",
    "file": "Q125_SVG_Green_Ellipse.html"
  },
  {
    "number": 126,
    "title": "Semantic Layout SVG",
    "file": "Q126_Semantic_Layout_SVG.html"
  },
  {
    "number": 127,
    "title": "Complete Semantic Webpage",
    "file": "Q127_Complete_Semantic_Webpage.html"
  },
  {
    "number": 128,
    "title": "Blog Three Articles",
    "file": "Q128_Blog_Three_Articles.html"
  },
  {
    "number": 129,
    "title": "Photo Gallery",
    "file": "Q129_Photo_Gallery.html"
  },
  {
    "number": 130,
    "title": "Newspaper Layout",
    "file": "Q130_Newspaper_Layout.html"
  },
  {
    "number": 131,
    "title": "SVG Sunset Scene",
    "file": "Q131_SVG_Sunset_Scene.html"
  },
  {
    "number": 132,
    "title": "Canvas House",
    "file": "Q132_Canvas_House.html"
  },
  {
    "number": 133,
    "title": "Canvas Linear Gradient",
    "file": "Q133_Canvas_Linear_Gradient.html"
  },
  {
    "number": 134,
    "title": "Canvas Bouncing Ball",
    "file": "Q134_Canvas_Bouncing_Ball.html"
  },
  {
    "number": 135,
    "title": "Semantic SVG Bar Chart",
    "file": "Q135_Semantic_SVG_Bar_Chart.html"
  },
  {
    "number": 136,
    "title": "Animated Canvas Dashboard",
    "file": "Q136_Animated_Canvas_Dashboard.html"
  }
];

const assignmentList = document.getElementById("assignmentList");
const assignmentSearch = document.getElementById("assignmentSearch");
const assignmentCount = document.getElementById("assignmentCount");

function displayAssignments(searchTerm = "") {
    if (!assignmentList) return;

    const query = searchTerm.trim().toLowerCase();
    const filteredAssignments = assignmentItems.filter(function(item) {
        return ("q" + item.number + " " + item.title).toLowerCase().includes(query);
    });

    assignmentList.innerHTML = "";

    if (assignmentCount) {
        assignmentCount.textContent = "Showing " + filteredAssignments.length +
            " of " + assignmentItems.length + " assignments";
    }

    if (filteredAssignments.length === 0) {
        assignmentList.textContent = "No assignments found. Try another search.";
        return;
    }

    filteredAssignments.forEach(function(item) {
        const card = document.createElement("article");
        card.className = "card assignment-card";

        const number = document.createElement("p");
        number.className = "assignment-number";
        number.textContent = "ASSIGNMENT " + item.number;

        const title = document.createElement("h3");
        title.textContent = item.title;

        const actions = document.createElement("div");
        actions.className = "assignment-actions";

        const view = document.createElement("a");
        view.href = "assignments/" + encodeURIComponent(item.file);
        view.target = "_blank";
        view.rel = "noopener";
        view.className = "btn";
        view.textContent = "View";

        const download = document.createElement("a");
        download.href = "assignments/" + encodeURIComponent(item.file);
        download.download = item.file;
        download.className = "assignment-download";
        download.textContent = "Download";

        actions.appendChild(view);
        actions.appendChild(download);
        card.appendChild(number);
        card.appendChild(title);
        card.appendChild(actions);
        assignmentList.appendChild(card);
    });
}

if (assignmentSearch) {
    assignmentSearch.addEventListener("input", function() {
        displayAssignments(assignmentSearch.value);
    });
}

displayAssignments();
