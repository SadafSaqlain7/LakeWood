import { Text, Image, Button, View, StyleSheet, Pressable, TextInput } from 'react-native';
import { fonts } from '../theme/theme';
import { useContext, useState } from 'react';
import LogoTextContainer from '../components/ui/LogoTextContainer';
import Input from '../components/ui/Input';
import ActionButton from '../components/ui/ActionButton';
import FooterText from '../components/ui/FooterText';
import Divider from '../components/ui/Divider';
import RememberMeCheckbox from '../components/ui/RememberCheckBox';
import GobackArrow from '../components/ui/GobackArrow';
import { Ionicons } from '@expo/vector-icons';
import AppleLogo from '../assets/svgs/applelogoblack.svg';
import FacebookLogo from '../assets/svgs/facebooklogo.svg';
import GoogleLogo from '../assets/svgs/googlelogo.svg'
import LockImage from '../assets/svgs/Lock.svg';
import MessageImage from '../assets/svgs/Message.svg';
import HomeScreen from '../screens/HomeScreen';
import SignUpScreen from '../screens/SignUpScreen';
import { AuthContext } from '../App';

export default function LoginScreen({ value, icon, placeholder, navigation }) {
    //const { setUser } = useContext(AuthContext)
    const { user, setUser } = useContext(AuthContext);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    return (
        <View style={styles.Container}>
            <GobackArrow />
            <View >
                <LogoTextContainer
                    title="Let's get you started"
                    subtitle="Sign In to continue" />
            </View>

            <Input
                placeholder="Email"
                Icon={<MessageImage />}
                value={email}
                onChangeText={setEmail}
            />

            <Input
                placeholder="Password"
                Icon={<LockImage />}
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />
            <View style={styles.checkboxContainer}>
                <RememberMeCheckbox />
                <Pressable onPress={() => navigation.navigate("ForgetPassword")}>
                    <Text style={styles.passwordtext}>Forgot Password?</Text>
                </Pressable>
            </View>

            <ActionButton title="Sign In" onPress={() => setUser({ userId: '1234' })} />

            <Divider style={styles.divider} />

            <View style={styles.mainIconContainer} >
                <Pressable style={styles.iconContainer}>
                    <FacebookLogo style={styles.frames} />
                </Pressable>
                <Pressable style={styles.iconContainer}>
                    <GoogleLogo style={styles.frames} />
                </Pressable>
                <Pressable style={styles.iconContainer}>
                    <AppleLogo style={styles.frames} />
                </Pressable>
            </View>

            <FooterText title=" Don't have an account"
                subtitle="Sign Up" style={styles.footer} onPress={() => navigation.navigate("SignUpScreen")} />


        </View>
    );

}

const styles = StyleSheet.create(
    {
        Container: {
            flex: 1,
            padding: 22,
            marginTop: 35,
        },

        image:
        {
            //padding: 10,
            margin: 10
        },
        checkboxContainer:
        {
            flexDirection: 'row',
            marginBottom: 20
        },
        divider:
        {
            marginBottom: 20,
        },
        footer:
        {
            marginTop: 60
        },
        passwordtext:
        {
            fontFamily: fonts.SemiBold,
            marginLeft: 60,
            marginTop: 10
        },
        mainIconContainer:
        {
            //marginTop: 20,
            flexDirection: 'row',
            padding: 10,
            //marginHorizontal: 10
        },
        iconContainer:
        {
            width: 88,
            height: 60,
            borderWidth: 1,
            borderRadius: 10,
            borderColor: 'black',
            alignItems: 'center',
            paddingTop: 15,
            paddingBottom: 15,
            marginRight: 15
        }
    });
