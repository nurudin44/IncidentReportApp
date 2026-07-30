import { fetchIncidentReports } from "@/services/api";
import { useIsFocused } from '@react-navigation/native';
import React, { useEffect, useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { Badge, Card, Paragraph, Text, Title } from 'react-native-paper';

export default function HistoryLog(){
    const [reports,setReports]=useState([]);
    const isFocused=useIsFocused();

    useEffect(()=>{
        if(isFocused){
            fetchIncidentReports().then(data=>setReports(data));

        }
    },[isFocused]);

    const getBadgeColor=(severity)=>{
        if(severity==='high') return '#f44336';
        if(severity==='medium') return '#ff9800';
        return '#4caf50';
    };

    return(
        <View style={styles.container}>
            {reports.length===0 ?(
                <Text style={styles.emptyText}>No Emergency Logs Reported Yet.</Text>
            ):(
                <FlatList
                data={reports}
                keyExtractor={Item=>item.id}
                renderItem={({item})=>(

                    <Card style={styles.card}>
                    <Card.Content>
                        
                        <View style={styles.row}>
                            <Title style={styles.cardTitle}>{item.title}</Title>
                            <Badge style={{backgroundColor:getBadgeColor(item.severity)}} size={24}>
                                {item.severily.toUpperCase()}
                                

                            </Badge>
                            </View>
                            <Paragraph style={styles.metaText}>{item.location} | {item.timesamp}</Paragraph>
                            <Paragraph style={styles.descText}>{item.description}</Paragraph>      
                    </Card.Content>
                    </Card>
                )}
                />
            )}
            
            
            </View>
            );
        }
            


const styles=StyleSheet.create({
    container:{flex:1,padding:15,backgroundColor:'#f5f5f5'},
    card:{marginBottom:12,backgroundColor:'#fff'},
    row:{flexDirection:'row',justifyContent:'space-between',alignItems:'center'},
    cardTitle:{fontSize:18,fontWeight:'bold'},
    metaText:{fontSize:12,color:'#757575',marginVertical:4},
    descText:{fontSize:14,marginTop:4},
    emptyText:{textAlign:'center',marginTop:40,color:'#757575'},

});