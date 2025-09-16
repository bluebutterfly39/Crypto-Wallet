import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { Label } from '@/components/ui/label';
import { BankDetails } from '@/types';
import { useWallet } from '@/context/WalletContext';
import { updateUserInfo } from '@/api/profile/profile';
import FadeContent from '@/animation/FadeContent/FadeContent';
import AnimatedContent from '@/animation/AnimatedContent/AnimatedContent';

const Profile: React.FC = () => {
  const { user } = useAuth();
  const { bankDetails } = useWallet();
  const [userInfo, setUserInfo] = useState({
    username: user?.username || '',
    email: user?.email || '',
    password: user?.password || ''
  });
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  const [bankInfo, setBankInfo] = useState<BankDetails>(bankDetails || {
    accountNumber: '',
    routingNumber: '',
    referenceCode: '',
    bankName: ''
  });

  const handleUserInfoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserInfo({
      ...userInfo,
      [e.target.name]: e.target.value
    });
  };

  const handleBankInfoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBankInfo({
      ...bankInfo,
      [e.target.name]: e.target.value
    });
  };

  const saveUserInfo = async () => {
    const response = await updateUserInfo(userInfo);
    if (response.success === true) {
      toast.success("User information updated successfully!");
    } else {
      toast.error(response.message);
    }
  };

  const saveBankInfo = () => {
    // In a real app, this would update the bank details in the database
    toast.success("Bank information updated successfully!");
  };

  const handleChangePassword = () => {
    // In a real app, this would update the password in the database
    if (newPassword === "") {
      toast.error("Enter your new password!");
      return;
    }
    if (newPassword !== confirmNewPassword) {
      toast.error("Passwords do not match!");
      return;
    }
    toast.success("Password updated successfully!");
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-background to-secondary">
        <Navbar />

        <div className="p-4 md:p-8">
          <div className="max-w-4xl mx-auto">

            <FadeContent blur={true} duration={1000} easing="ease-out" initialOpacity={0}>
              <h1 className="text-3xl font-bold mb-6">Profile Settings</h1>
            </FadeContent>

            <AnimatedContent
              distance={70}
              direction="vertical"
              reverse={false}
              config={{ tension: 80, friction: 20 }}
              initialOpacity={0}
              animateOpacity
              scale={1.0}
              threshold={0.2}
              delay={500}
            >
              <Card className="p-0.5 [background:linear-gradient(45deg,#172033,theme(colors.slate.800)_50%,#172033)_padding-box,conic-gradient(from_var(--border-angle),theme(colors.slate.600/.48)_80%,_theme(colors.indigo.500)_86%,_theme(colors.indigo.300)_90%,_theme(colors.indigo.500)_94%,_theme(colors.slate.600/.48))_border-box] rounded-2xl border border-transparent animate-border">
                <div className="bg-[#172033] rounded-lg">
                  <CardHeader>
                    <CardTitle>User Information</CardTitle>
                    <CardDescription>Update your personal details here</CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="grid w-full items-center gap-2">
                      <Label htmlFor="username">Username</Label>
                      <Input
                        id="username"
                        name="username"
                        value={userInfo.username}
                        onChange={handleUserInfoChange}
                        placeholder="Username"
                        className="bg-[#1e293b] border-[#2d3748] focus:border-[#6366f1]"
                      />
                    </div>
                    <div className="grid w-full items-center gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={userInfo.email}
                        onChange={handleUserInfoChange}
                        placeholder="Email address"
                        className="bg-[#1e293b] border-[#2d3748] focus:border-[#6366f1]"
                      />
                    </div>
                  </CardContent>
                  <CardFooter className='flex gap-4 md:flex-row flex-col'>
                    <Button onClick={saveUserInfo} className='w-full md:w-auto bg-[#6366f1] hover:bg-[#4f46e5]'>Save Changes</Button>
                    <Button variant='outline' onClick={() => setShowChangePassword(true)} className='w-full md:w-auto border-[#2d3748] hover:bg-[#1e293b] [background:linear-gradient(45deg,#172033,theme(colors.slate.800)_50%,#172033)_padding-box,conic-gradient(from_var(--border-angle),theme(colors.slate.600/.48)_80%,_theme(colors.indigo.500)_86%,_theme(colors.indigo.300)_90%,_theme(colors.indigo.500)_94%,_theme(colors.slate.600/.48))_border-box] rounded-md border border-transparent animate-border'>Change Password</Button>
                  </CardFooter>
                </div>
              </Card>
            </AnimatedContent>

            <div className={`w-full h-screen fixed top-0 left-0 bg-[#00000030] backdrop-blur-sm ${showChangePassword ? 'block' : 'hidden'}`}>
              <div className='w-full h-full flex justify-center items-center'>
                <Card className='w-full max-w-md p-0.5 [background:linear-gradient(45deg,#172033,theme(colors.slate.800)_50%,#172033)_padding-box,conic-gradient(from_var(--border-angle),theme(colors.slate.600/.48)_80%,_theme(colors.indigo.500)_86%,_theme(colors.indigo.300)_90%,_theme(colors.indigo.500)_94%,_theme(colors.slate.600/.48))_border-box] rounded-2xl border border-transparent animate-border'>
                  <CardHeader>
                    <CardTitle>Change Password</CardTitle>
                    <CardDescription>Enter your new password below</CardDescription>
                  </CardHeader>
                  <CardContent className='space-y-4'>
                    <Input type='password' placeholder='New Password' value={userInfo.password} onChange={handleUserInfoChange} />
                    <Input type='password' placeholder='Confirm New Password' value={userInfo.password} onChange={handleUserInfoChange} />
                  </CardContent>
                  <CardFooter className='flex gap-4'>
                    <Button onClick={handleChangePassword} className=''>Change Password</Button>
                    <Button variant='outline' onClick={() => setShowChangePassword(false)} className=' [background:linear-gradient(45deg,#172033,theme(colors.slate.800)_50%,#172033)_padding-box,conic-gradient(from_var(--border-angle),theme(colors.slate.600/.48)_80%,_theme(colors.indigo.500)_86%,_theme(colors.indigo.300)_90%,_theme(colors.indigo.500)_94%,_theme(colors.slate.600/.48))_border-box] rounded-md border border-transparent animate-border'>Cancel</Button>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
