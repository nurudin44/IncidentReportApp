import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import React, { useState } from "react";
import { Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Button, HelperText, SegmentedButtons, TextInput } from "react-native-paper";
import { submitIncidentReport } from "../../services/api";

export default function ReportForm(){
    const [title ,setTitle]=useState('');
    const [description,setDiscription]=useState('');
    const[severity,setSeverity]=useState('medium');
    const [location,setLocation]=useState('');
    const[loading,setLoading]=useState(false);
    const [image,setImage]=useState<string | null>(null);
 
    const pickImage=async()=>{

        let result=await ImagePicker.launchImageLibraryAsync({
            mediaTypes:ImagePicker.MediaTypeOptions.Images,
            allowsEditing:true,
            quality:0.7,
        });
        if(!result.canceled){
            setImage(result.assets[0].uri);

        }
    };
    
    

    const handleSubmit = async()=>{
        if(!title || !description ||!location || !image) {
            Alert.alert('Error','Please fill out all visible form field.');
            return;
        }
        setLoading(true);

        const response=await submitIncidentReport({title,description,severity,location});
        setLoading(false);

        try{
            const formData=new FormData();
            formData.append('title',title);
            formData.append('description',description);
            formData.append('image',image);

            const uriParts=image.split('.');
            const fileType=uriParts[uriParts.length-1];

            formData.append('photo',{
                uri:image,
                name:'photo.${fileType}',
                type:'image/${fileType}',
            });
            setTimeout(()=>{
                setLoading(false);
                alert('Incident reported successfully!');
                router.replace('/');
            },2000);

        }catch(error){
            alert('Upload failed');
            setLoading(false);
        
        }
    };
    return(
        <ScrollView contentContainerStyle={styles.container}>
            
            <TextInput label="Incident Title(e.g, Accident , Fire ,Electricity Equipment Vandals/Damages..)" value={title} onChangeText={setTitle} mode="outlined" style={styles.input} />
            <TextInput label="Location Details" value={location} onChangeText={setLocation} mode="outlined"style={styles.input} icon="map-marker"/>
        <HelperText type="info" style={styles.label}>Select Emergency Severity Lavel</HelperText>
        <SegmentedButtons value={severity} onValueChange={setSeverity} buttons={[
            {value:'low',label:'low', checkedColor:'#fff',style:severity==='low' && {backgroundColor:'#4caf50'}},
            {value:'medium',label:'medium',checkedColor:'#fff',style:severity==='medium' && {backgroundColor:'#ff9800'}},
            {value:'high',label:'Critical',checkedColor:'#fff',style:severity==='high' && {backgroundColor:'#f44336'}},

        ]}
        style={styles.segmented}
        />
            <TextInput label="Detailed Description" value={description} style={styles.input}  multiline numberOfLines={5}  onChangeText={setDiscription} mode="outlined" />
            <TouchableOpacity style={styles.imageButton} onPress={pickImage}>
                <Text style={styles.imageButtonText}>Add Image Evidence </Text>
            </TouchableOpacity>

            {image && <Image source={{uri:image}} style={styles.mediaAttached}/>}

            <Button mode="contained" onPress={handleSubmit} style={styles.submitBtn} loading={loading} disabled={loading} buttonColor="#b71c1c">
                Submit Incident Report
            </Button>
            </ScrollView>
    );
}
            
const styles=StyleSheet.create({
    container:{flexGrow:1,backgroundColor:'#fff',padding:20,backgroundColor:'#fff'},
    
    input:{marginBottom:15,},
    label :{backgroundColor:'#007AFF',paddingLeft:0,fontSize:14},
    segmented:{marginBottom:20},
    submitBtn:{marginTop:10,paddingVertical:5},
    imageButton:{backgroundColor:'#4a4e69',padding:12,borderRadius:8,alignItems:'center',marginBottom:16},
    mediaAttached:{width:100,height:200,borderRadius:8,marginBottom:16,resizeMode:'cover'},
    imageButtonText:{color:'#fff',fontWeight:'600'},
});