
const tab = [
    {
        id: "tab1",
        title: "Tab_one",
        content: "This is the first tab",
    },
    {
        id: "tab2",
        title: "Tab_two",
        content: "This is the second tab",
    },
    {
        id: "tab3",
        title: "Tab_three",
        content: "This is the third tab",
    }
]


document.addEventListener("DOMContentLoaded", function(){

    let activeTab = tab[0].id;

    function render(){
      

        // tabButtonContent.textContent = activeTab;

       
       const tabContainer  = document.querySelector(".tabContainer");
       const tabsContentContainer = document.querySelector(".tabsContentContainer");

       tab.forEach((ele)=>{
       const tabButton = document.createElement("BUTTON");

       tabContainer.appendChild(tabButton);
       tabButton.textContent = ele.title;
       tabButton.className = "tabLinks";
       tabButton.setAttribute("data-id", ele.id);

       const tabButtonContent = document.createElement("div");
       tabButtonContent.id = ele.id;
       tabButtonContent.className = "tabbuttonContent";
       tabButtonContent.innerHTML = `<h1>${ele.title}</h1><p>${ele.content}</p>`;
       tabsContentContainer.appendChild(tabButtonContent);
    })
    //event delegation - 

    tabContainer.addEventListener("click", (event)=>{
       if( event.target.matches(".tabLinks") ){
        const tabId = event.target.getAttribute("data-id");
        
        if( activeTab !== tabId ){
          openTab(tabId);
          activeTab = tabId;      
          }
        

       }
    })

    function openTab(tabId){
        const tabButtons = document.querySelectorAll(".tabbuttonContent");
        const tabLinks = document.querySelectorAll(".tabLinks");

        tabButtons.forEach((tabButton)=> tabButton.classList.remove("active"));
        tabLinks.forEach((tabLink)=> tabLink.classList.remove("active"));

        document.getElementById(tabId).classList.add("active"); //adding active class in the class list of the tab content
        document.querySelector(`button[data-id = "${tabId}"]`).classList.add("active");     //adding active class in the class list of the tab button - here we added the attribute to the tab buttons using set attribute
        

    }

    }
    render();
    document.getElementById(activeTab).classList.add("active");
    document.querySelector(`button[data-id = "${activeTab}"]`).classList.add("active"); 

})