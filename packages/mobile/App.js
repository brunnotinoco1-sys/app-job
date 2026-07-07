import React, { useEffect, useState } from 'react';
import { SafeAreaView, View, Text, TextInput, Button, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { apiFetch, apiPost } from './src/api';

export default function App(){
  const [jobs, setJobs] = useState([]);
  const [jobType, setJobType] = useState('');
  const [title, setTitle] = useState('');
  const [employer, setEmployer] = useState('');
  const [description, setDescription] = useState('');

  useEffect(()=>{ fetchJobs(); }, []);

  async function fetchJobs(){
    try{
      const q = jobType ? `?job_type=${encodeURIComponent(jobType)}` : '';
      const res = await apiFetch(`/api/jobs${q}`);
      setJobs(res);
    }catch(err){ console.log(err); }
  }

  async function handleCreate(){
    try{
      await apiPost('/api/jobs', { employer, title, job_type: jobType, description });
      setEmployer(''); setTitle(''); setDescription('');
      fetchJobs();
      alert('Vaga criada (demo)');
    }catch(err){ alert('Erro: ' + err.message); }
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}><Text style={styles.brand}>Wendell Job</Text></View>

      <View style={styles.hero}>
        <Text style={styles.h1}>Encontre trabalho ou contrate talento</Text>
        <View style={styles.searchRow}>
          <TextInput placeholder="Tipo de trabalho (ex: vendedor)" placeholderTextColor="#98A0B3" style={styles.input} value={jobType} onChangeText={setJobType} />
          <Button title="Procurar" color="#2563EB" onPress={fetchJobs} />
        </View>
      </View>

      <View style={styles.form}>
        <Text style={styles.sectionTitle}>Criar vaga (contratante demo)</Text>
        <TextInput placeholder="Empresa" placeholderTextColor="#98A0B3" style={styles.input} value={employer} onChangeText={setEmployer} />
        <TextInput placeholder="Título" placeholderTextColor="#98A0B3" style={styles.input} value={title} onChangeText={setTitle} />
        <TextInput placeholder="Descrição" placeholderTextColor="#98A0B3" style={styles.input} value={description} onChangeText={setDescription} />
        <Button title="Criar vaga" color="#2563EB" onPress={handleCreate} />
      </View>

      <FlatList data={jobs} keyExtractor={item=>item.id} renderItem={({item})=> (
        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.muted}>{item.employer} • {item.location || '—'}</Text>
          <Text style={styles.cardDesc}>{item.description}</Text>
        </TouchableOpacity>
      )} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:{flex:1, backgroundColor:'#0F1724'},
  header:{height:64, justifyContent:'center', paddingHorizontal:16},
  brand:{color:'#2563EB', fontWeight:'700', fontSize:20},
  hero:{padding:16, alignItems:'center'},
  h1:{color:'#E6EEF3', fontSize:18, marginBottom:8},
  searchRow:{flexDirection:'row', gap:8, alignItems:'center'},
  input:{backgroundColor:'#0f1a2b', color:'#E6EEF3', padding:10, borderRadius:8, width:220, marginRight:8},
  form:{padding:16},
  sectionTitle:{color:'#E6EEF3', marginBottom:8, fontWeight:'600'},
  card:{backgroundColor:'#0f1a2b', margin:12, padding:12, borderRadius:10},
  cardTitle:{color:'#E6EEF3', fontWeight:'700'},
  muted:{color:'#98A0B3'},
  cardDesc:{color:'#E6EEF3', marginTop:6}
});
