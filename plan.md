CAPSTONE PLAN
Problem: As an HR professional, I would like to make a tool that identifies employees with incomplete onboarding requirements, prioritizes those waiting the longest, and counts how many need follow-up

Questions, with answers: How many days before an employee needs a follow-up? (More than 7 days.) Does exactly 7 days count? (No.) What information does the tracker hold? (Employee name, days since hire, and onboarding completion status.) Who should be prioritized? (Employees waiting the longest.) Should employees who completed onboarding be included? (No.)

Inputs: A list of employees, each with a name (text), daysSinceHire (number), and completed (Boolean).

Steps:
Keep employees with incomplete onboarding and more than 7 days since hire.
Sort them by days since hire, most days first.
Print each qualifying employee, then the total number needing follow-up.

Outputs: “Follow-up needed: Casey (20 days since hire)”, one line per qualifying employee, then “2 employees need follow-up”.

Test cases:
Alex, 12 days, incomplete: listed, because more than 7 days have passed.
Jordan, 5 days, incomplete: left out, because a follow-up is not due yet.
Taylor, 15 days, completed: left out, because onboarding is complete.
Morgan, 7 days, incomplete: left out, because exactly 7 days does not count.
Casey, 20 days, incomplete: listed first, because Casey has been waiting the longest.

Pseudocode:
CREATE a function that checks if onboarding is incomplete and daysSinceHire is more than 7.
FOR EACH employee: IF the function returns true, add the employee to followUp.
SORT followUp by daysSinceHire, most days first.
FOR EACH employee in followUp: PRINT the name and days since hire.
PRINT how many employees are in followUp
