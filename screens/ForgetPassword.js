import { Text, View, Pressable, Image, StyleSheet } from 'react-native';
import GobackArrow from './GobackArrow';
import LogoTextContainer from './LogoTextContainer';
import ActionButton from './ActionButton';
import Input from './Input';
import { useState } from 'react';

export default function ForgetPassword() {
    const [email, setEmail] = useState('');
    return (
        <View style = {styles.Container}>
            <GobackArrow />
            <View >
                <LogoTextContainer
                    title="Forgot password?"
                    subtitle="Enter your details to continue" />
            </View>
            <Input
                placeholder="Email"
                // icon={require('../assets/images/message.png')}
                value={email}
                onChangeText={setEmail}
            />
            <ActionButton title="Continue" onPress={() => navigation.navigate("LoginScreen")} />
        </View>
    );
}

const styles = StyleSheet.create(
{
        Container:
    {
        flex: 1,
        padding: 22,
        marginTop: 35,
    },
}

);