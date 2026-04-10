<!--
 * @Description: 登录页面
 * @Autor: qian
 * @Date: 2023-06-12 17:40:14
 * @LastEditors: qian
 * @LastEditTime: 2023-06-15 15:33:23
-->
<template>
  <div class="login">
    <div class="container">
      <div style="height: 50px">登录</div>
      <el-form ref="loginFormRef" :model="loginForm" :rules="loginRules">
        <el-form-item prop="username">
          <el-input v-model="loginForm.username" :prefix-icon="User" />
        </el-form-item>
        <el-form-item prop="password">
          <el-input v-model="loginForm.password" type="password" show-password :prefix-icon="Lock" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :loading="loading" @click="handleLogin()">登录</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script>
  import { reactive, ref, toRefs } from 'vue'
  import { useRouter } from 'vue-router'

  import { login } from '@/api/login.js'
  import { setToken } from '@/utils/auth'
  import { Lock, User } from '@element-plus/icons-vue'
  import { ElForm, ElMessage } from 'element-plus'

  export default {
    name: 'Login'
  }
</script>
<script setup>
  const router = useRouter()

  const loginFormRef = ref(ElForm)

  const state = reactive({
    loginForm: {
      username: '',
      password: ''
    },
    loginRules: {
      username: [{ required: true, trigger: 'blur', message: '用户名不能为空' }],
      password: [{ required: true, trigger: 'blur', validator: validatePassword }]
    },
    loading: false
  })
  const { loginForm, loginRules, loading } = toRefs(state)

  // 密码校验
  function validatePassword(rule, value, callback) {
    if (value.length < 6) {
      callback(new Error('密码长度不低于六位'))
    } else if (value.length > 30) {
      callback(new Error('密码长度不高于三十位'))
    } else {
      callback()
    }
  }
  // 点击登录
  function handleLogin() {
    loginFormRef.value.validate((valid) => {
      if (valid) {
        loading.value = true
        login()
          .loginByUsername(state.loginForm)
          .then((res) => {
            if (res.success) {
              setToken(res.result)
              router.push({ path: '/' })
              // this.$store.dispatch('setDictMap')
              // this.$store.dispatch('setFileUrl')
            }
            ElMessage({
              message: res.message,
              type: res.success ? 'success' : 'warning'
            })
            loading.value = false
          })
      }
    })
  }
</script>
<style lang="scss" scoped>
  .login {
    position: relative;
    width: 100%;
    height: 100%;
    background: url('../../assets/login/dashboard-bg.png');
    background-size: 100% 100%;
    .container {
      position: absolute;
      top: 300px;
      left: 785px;
      width: 350px;
      height: 310px;
      padding: 20px;
    }
  }
</style>
