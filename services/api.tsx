let reportsMockDatabase=[];

export const submitIncidentReport=async(reportData)=>{
    return new Promise((resolve)=>{
        setTimeout(()=>{
            const newReport={
                id:Date.now().toString(),
                timestamp:new Date().toLocaleString(),
                ...reportData
            };
            reportsMockDatabase.unshift(newReport);
            resolve({succes:true,data:newReport});
        })
    }, 800);
};

export const fetchIncidentReports=async()=>{
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve([...reportsMockDatabase]);

        },500);
    });
};